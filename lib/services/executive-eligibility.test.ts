import assert from "node:assert/strict";
import { test } from "node:test";
import type { Prisma } from "@prisma/client";
import { allowedExecutiveSources, executiveIdentity } from "../executive-eligibility";
import { saveOrderExecutives } from "./executives";
import { createOrderSchema } from "../validation/orders";
import { applyExecutiveToSelectedSchools } from "../school-executives";

test("billing and end-user eligibility: Christian groups override bookseller billing", () => {
  for (const booksellerBilling of [false, true]) for (const christianBilling of [false, true]) for (const christianEndUsers of [false, true]) {
    assert.deepEqual(allowedExecutiveSources({ booksellerBilling, christianBilling, christianEndUsers }),
      christianBilling || christianEndUsers ? ["executive", "christian"] : booksellerBilling ? ["executive", "bookseller"] : ["executive"]);
  }
});

function input(source: "executive" | "bookseller" | "christian", vendor = false, christianGroup = false) {
  return createOrderSchema.parse({
    sheet1: { orderPlacedDate: "2026-11-24", orderType: "descriptive", descriptiveMode: "individual",
      billingToType: vendor ? "vendor" : christianGroup ? "group" : "school", billingToCode: vendor ? "BS1" : christianGroup ? "C1-001" : "PT1", billingToName: "Payer",
      shippingToType: "individual", shippingToName: "Recipient", shippingToSummary: "Address" },
    descriptiveRows: [{ schoolCode: "PT1", schoolName: "School", itemCode: "ITEM1", itemName: "Book", quantity: 1 }],
    schoolExecutives: [{ schoolCode: "PT1", incumbentCode: "SAME1", name: "Forged name", executiveSource: source,
      booksellerExecutiveId: source === "bookseller" ? 1 : undefined, christianIncumbentId: source === "christian" ? 2 : undefined, updateDefault: true }]
  });
}
function mock(christian = false, code = "SAME1", saved: object | null = null) {
  const written: { defaults: unknown[]; orders: unknown[]; lookups: string[] } = { defaults: [], orders: [], lookups: [] };
  const tx = {
    schoolGroup: { findMany: async () => christian ? [{ groupCode: "C1-001" }] : [] },
    executive: { findUnique: async () => { written.lookups.push("executive"); return { incumbentCode: code, name: "Base person" }; } },
    booksellerExecutive: { findUnique: async () => { written.lookups.push("bookseller"); return { incumbentCode: code, name: "Bookseller person" }; } },
    christianIncumbent: { findUnique: async () => { written.lookups.push("christian"); return { incumbentCode: code, name: "Christian person" }; } },
    organisation: { findFirst: async () => ({ prCode: "PR1" }) },
    schoolExecutiveDefault: { upsert: async (args: unknown) => { written.defaults.push(args); }, deleteMany: async () => ({ count: 1 }) },
    orderSchoolExecutive: { findUnique: async () => saved, deleteMany: async () => ({ count: 1 }), createMany: async ({ data }: {data: unknown[]}) => { written.orders.push(...data); } }
  } as unknown as Prisma.TransactionClient;
  return { tx, written };
}
test("server resolves every eligible source and saves trusted names and source IDs in defaults and orders", async () => {
  for (const source of ["executive", "bookseller", "christian"] as const) {
    const { tx, written } = mock(source === "christian");
    await saveOrderExecutives(tx, 1, input(source, source === "bookseller", source === "christian"));
    assert.deepEqual(written.lookups, [source]);
    assert.equal(written.defaults.length, 1);
    const row = written.orders[0] as Record<string, unknown>;
    assert.equal(row.executiveSource, source);
    assert.equal(row.booksellerExecutiveId, source === "bookseller" ? 1 : null);
    assert.equal(row.christianIncumbentId, source === "christian" ? 2 : null);
    assert.notEqual(row.name, "Forged name");
  }
});
test("server rejects ineligible sources and mismatched record codes", async () => {
  await assert.rejects(saveOrderExecutives(mock().tx, 1, input("bookseller")), /not available/);
  await assert.rejects(saveOrderExecutives(mock().tx, 1, input("christian")), /not available/);
  // A Christian end-user group excludes booksellers even when the bill goes to a bookseller.
  const order = input("bookseller", true);
  order.sheet1.descriptiveMode = "multiple_group"; order.sheet1.endUserGroupCode = "C1-001";
  await assert.rejects(saveOrderExecutives(mock(true).tx, 1, order), /not available/);
  order.schoolExecutives![0] = { ...order.schoolExecutives![0], executiveSource: "christian", christianIncumbentId: 2 };
  await saveOrderExecutives(mock(true).tx, 1, order);
  await assert.rejects(saveOrderExecutives(mock(false, "DIFFERENT").tx, 1, input("bookseller", true)), /mismatched/);
});
test("unchanged historical identities preserve names; bulk assignment retains source and record ID", async () => {
  const order = input("christian", false, true);
  order.schoolExecutives![0].updateDefault = false;
  const { tx, written } = mock(true, "DIFFERENT", { ...order.schoolExecutives![0], name: "Historical person" });
  await saveOrderExecutives(tx, 1, order);
  assert.deepEqual(written.lookups, []);
  assert.equal((written.orders[0] as {name: string}).name, "Historical person");
  const selected = { incumbentCode: "SAME1", name: "Christian person", executiveSource: "christian" as const, christianIncumbentId: 2 };
  const rows = applyExecutiveToSelectedSchools([], [{ schoolCode: "PT1", schoolName: "School" }], selected);
  assert.equal(rows[0].christianIncumbentId, 2);
  assert.equal(rows[0].executiveSource, "christian");
  assert.notEqual(executiveIdentity(selected), executiveIdentity({ ...selected, christianIncumbentId: 3 }));
  assert.notEqual(executiveIdentity(selected), executiveIdentity({ incumbentCode: "SAME1" }));
});
