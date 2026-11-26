import test from "node:test";
import assert from "node:assert/strict";
import { analyseOrganisationIncumbents, organisationIncumbentHeaders as header, parseOrganisationIncumbentRows } from "./organisation-incumbent-import";

test("preserves historical rows, duplicate codes, placeholders, text and raw values", () => {
  const first = ["PR00001", "School", "1/05/2025", "2020-21", "IN00001", "Left", " Person A ", "Principal", "001234", "X", "x", null, null, null, "001100", "0", "NA", "00012", "Individual", "Y", "N", "000123456789", "IFSC0001", "Bank"];
  const second = ["PR00002", "Another school", "x", "2026-27", "IN00001", "Ledt", "Person B"];
  const rows = parseOrganisationIncumbentRows([header, first, [], second]);
  assert.equal(rows.length, 2);
  assert.equal(rows[1].sourceSheetRow, 4);
  assert.equal(rows[0].name, "Person A");
  assert.equal(rows[0].contact1, "001234");
  assert.equal(rows[0].bankAccount, "000123456789");
  assert.equal(rows[0].panNumber, "0");
  assert.equal(rows[0].contact2, "X");
  assert.equal(rows[0].address, null);
  assert.equal(rows[1].designation, null);
  assert.deepEqual(rows[0].sourceValues, first);
  assert.equal(rows[1].status, "Ledt");
  const report = analyseOrganisationIncumbents(rows);
  assert.equal(report.distinctIncumbentCodes, 1);
  assert.equal(report.duplicateCodes.length, 1);
  assert.deepEqual(report.unusualStatusRows, [{sourceSheetRow: 4, status: "Ledt"}]);
});

test("validates headers, identity, extra data, types and empty sources", () => {
  assert.throws(() => parseOrganisationIncumbentRows([["wrong", ...header.slice(1)]]), /headers/);
  assert.throws(() => parseOrganisationIncumbentRows([header, ["PR1", "School"]]), /required/);
  const row = ["PR1", "School", "x", "2025-26", "IN1", "Active", "Name"];
  assert.throws(() => parseOrganisationIncumbentRows([header, [...row, ...Array(17).fill(null), "extra"]]), /extra columns/);
  assert.throws(() => parseOrganisationIncumbentRows([header, [...row, {}]]), /unsupported cell type/);
  assert.throws(() => parseOrganisationIncumbentRows([header, []]), /no data/);
  assert.throws(() => parseOrganisationIncumbentRows({ values: [] }), /Expected source rows/);
});
