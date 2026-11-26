import test from "node:test";
import assert from "node:assert/strict";
import { analyseChristianIncumbents, parseChristianIncumbentRows } from "./christian-incumbent-import";

const header = ["Organisation Code", "Christian\nInc_Code", "Incumbent\nName", "Religious\nHierarchy", "Religious\nHierarchy", "Contact\nNo-1", "Contact\nNo-2", "E-mail"];
test("retains conflicting incumbent codes, source rows, placeholders and mixed contacts", () => {
  const first = ["C1-002", "IN-C0006", " Person A ", "Unknown", "Education", "0123\nmail@example.com", "X"];
  const rows = parseChristianIncumbentRows([header, first, [], ["C1-002", "IN-C0006", "Person B", "NA", "0", "x", "X", "NA"]]);
  assert.equal(rows.length, 2);
  assert.equal(rows[1].sourceSheetRow, 4);
  assert.equal(rows[0].name, "Person A");
  assert.deepEqual(rows[0].sourceValues, first);
  assert.equal(rows[0].contact1, "0123\nmail@example.com");
  assert.equal(rows[0].email, null);
  assert.equal(rows[1].religiousHierarchy2, "0");
  const report = analyseChristianIncumbents(rows);
  assert.equal(report.distinctIncumbentCodes, 1);
  assert.deepEqual(report.duplicateCodes[0].entries.map(r => r.name), ["Person A", "Person B"]);
  assert.deepEqual(report.emailInContactRows, [2]);
});
test("rejects invalid headers, missing identity, extra data and empty sources", () => {
  assert.throws(() => parseChristianIncumbentRows([[...header.slice(0, 7), "Wrong"]]), /headers/);
  assert.throws(() => parseChristianIncumbentRows([header, ["C1-001", "", "Name"]]), /required/);
  assert.throws(() => parseChristianIncumbentRows([header, ["C1-001", "IN-C0001", "Name", null, null, null, null, null, "extra"]]), /extra columns/);
  assert.throws(() => parseChristianIncumbentRows([header, []]), /no data/);
});
