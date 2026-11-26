import assert from "node:assert/strict";
import { test } from "node:test";
import type { Prisma } from "@prisma/client";
import { sheet1Schema } from "../validation/orders";
import { resolveCommissionData } from "./order-commission";
import { searchCommissionIncumbents } from "./commission-incumbents";
import { commissionLabel } from "../commission-label";

const base = { orderPlacedDate: "2026-11-24", orderType: "ambiguous", billingToType: "individual", billingToName: "Payer",
  shippingToType: "individual", shippingToName: "Recipient", shippingToSummary: "Address", commissionEnabled: true,
  commissionPartyCode: "IN001", commissionPercentage: 7.5 };

for (const [type, field, model, idField] of [
  ["organisation_incumbent", "commissionOrganisationIncumbentId", "organisationIncumbent", "organisationIncumbentId"],
  ["christian_incumbent", "commissionChristianIncumbentId", "christianIncumbent", "christianIncumbentId"]
] as const) {
  test(type + " validates identity, uses trusted snapshots and retains historical selections", async () => {
    const input = sheet1Schema.parse({ ...base, commissionPartyType: type, [field]: 7, commissionPartyName: "Forged", commissionOrganisationCode: "Wrong" });
    const tx = { [model]: { findUnique: async ({ where }: { where: unknown }) => {
      assert.deepEqual(where, { [idField]: 7 });
      return { incumbentCode: "IN001", name: "Actual person", organisationCode: "PR001" };
    } } } as unknown as Prisma.TransactionClient;
    const saved = await resolveCommissionData(tx, input);
    assert.equal(saved[field], 7);
    assert.equal(saved.commissionPartyName, "Actual person");
    assert.equal(saved.commissionOrganisationCode, "PR001");
    assert.equal(saved.commissionBooksellerExecutiveId, null);
    assert.equal(commissionLabel(saved), "IN001 · Actual person · PR001");
    assert.deepEqual(await resolveCommissionData({} as Prisma.TransactionClient, { ...input, commissionPercentage: 0 }, saved),
      { ...saved, commissionPercentage: 0 });
    await assert.rejects(resolveCommissionData(tx, { ...input, commissionPartyCode: "IN002" }), /must exist/);
    await assert.rejects(resolveCommissionData({ [model]: { findUnique: async () => null } } as unknown as Prisma.TransactionClient, input), /must exist/);
    // Same code with a different record ID must be revalidated, never reuse the old snapshot.
    await assert.rejects(resolveCommissionData({ [model]: { findUnique: async () => null } } as unknown as Prisma.TransactionClient,
      { ...input, [field]: 8 }, saved), /must exist/);
    for (const invalid of [undefined, 0, -1, 1.5]) {
      assert.equal(sheet1Schema.safeParse({ ...base, commissionPartyType: type, [field]: invalid }).success, false);
    }
    const disabled = sheet1Schema.parse({ ...input, commissionEnabled: false });
    assert.equal(disabled[field], undefined);
    assert.equal(disabled.commissionOrganisationCode, undefined);
    const cleared = await resolveCommissionData({} as Prisma.TransactionClient, disabled, saved);
    assert.equal(cleared[field], null);
    const manual = await resolveCommissionData({} as Prisma.TransactionClient, { ...input, commissionPartyType: "individual" }, saved);
    assert.equal(manual[field], null);
    assert.equal(manual.commissionOrganisationCode, null);
  });
}

test("incumbent search is bounded, preserves repeated codes and exposes only selection details", async () => {
  const common = { incumbentCode: "IN001", name: "Person", organisationCode: "PR001", sourceSheetRow: 2 };
  let calls = 0;
  const db = {
    organisationIncumbent: { findMany: async (args: { take: number; where: object; select: object }) => {
      calls++; assert.equal(args.take, 25);
      assert.equal("status" in args.where, false);
      assert.equal("bankAccount" in args.select, false);
      assert.equal("governmentIdentification" in args.select, false);
      return [{ ...common, organisationIncumbentId: 1, designation: "Principal", status: "Left" },
        { ...common, organisationIncumbentId: 2, sourceSheetRow: 3, designation: "Teacher", status: "Ledt" }];
    } },
    christianIncumbent: { findMany: async (args: { take: number }) => {
      calls++; assert.equal(args.take, 25);
      return [{ ...common, christianIncumbentId: 1, religiousHierarchy1: "Bishop", religiousHierarchy2: null }];
    } }
  } as unknown as Pick<Prisma.TransactionClient, "organisationIncumbent" | "christianIncumbent">;
  assert.deepEqual(await searchCommissionIncumbents(" a ", db), []);
  assert.equal(calls, 0);
  const options = await searchCommissionIncumbents("IN001", db);
  assert.equal(calls, 2);
  assert.equal(options.length, 3);
  assert.deepEqual(options.map(r => [r.type, r.recordId]), [["organisation_incumbent", 1], ["organisation_incumbent", 2], ["christian_incumbent", 1]]);
  assert.deepEqual(options.slice(0, 2).map(r => r.status), ["Left", "Ledt"]);
  assert.ok(options.every(r => !("bankAccount" in r)));
});
