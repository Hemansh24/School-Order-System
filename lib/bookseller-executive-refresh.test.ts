import assert from "node:assert/strict";
import { test } from "node:test";
import { planBooksellerExecutiveRefresh, type BooksellerExecutiveSourceRecord } from "./bookseller-executive-refresh";

const record = (incumbentCode: string, sourceSheetRow: number): BooksellerExecutiveSourceRecord => ({
  pbsCode: "PBS00001", incumbentCode, name: incumbentCode, designation: null,
  contact1: "9.83E+19", contact2: null, email: "NA", sourceValues: [],
  sourceSpreadsheetId: "current", sourceSheetId: 1, sourceSheetRow
});
test("refresh preserves IDs by code through reordering and plans exact additions and removals", () => {
  const existing = [{ ...record("BI1", 2), booksellerExecutiveId: 17 },
    { ...record("BI2", 3), booksellerExecutiveId: 23 },
    { ...record("BI3", 4), booksellerExecutiveId: 29 }];
  const plan = planBooksellerExecutiveRefresh(existing, [record("BI2", 2), record("BI1", 3), record("BI4", 4)]);
  assert.deepEqual(plan.retained.map(r => [r.id, r.record.incumbentCode]), [[23, "BI2"], [17, "BI1"]]);
  assert.ok(plan.retained.every(r => r.changed));
  assert.deepEqual(plan.removed.map(r => r.booksellerExecutiveId), [29]);
  assert.deepEqual(plan.inserted.map(r => r.incumbentCode), ["BI4"]);
});
test("refresh repeat is a no-op and refuses ambiguous incumbent identities", () => {
  const incoming = [record("BI1", 2)];
  const existing = [{ ...incoming[0], booksellerExecutiveId: 17 }];
  const plan = planBooksellerExecutiveRefresh(existing, incoming);
  assert.equal(plan.retained[0].changed, false);
  assert.equal(plan.inserted.length + plan.removed.length, 0);
  assert.throws(() => planBooksellerExecutiveRefresh([...existing, ...existing], incoming), /Duplicate/);
  assert.throws(() => planBooksellerExecutiveRefresh(existing, [...incoming, ...incoming]), /Duplicate/);
});
