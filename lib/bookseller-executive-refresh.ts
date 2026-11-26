import { isDeepStrictEqual } from "node:util";
import { parseBooksellerExecutiveRows } from "./bookseller-executive-import";

export type BooksellerExecutiveSourceRecord = ReturnType<typeof parseBooksellerExecutiveRows>[number] & {
  sourceSpreadsheetId: string; sourceSheetId: number;
};

export function planBooksellerExecutiveRefresh<T extends { booksellerExecutiveId: number; incumbentCode: string }>(
  existing: T[], records: BooksellerExecutiveSourceRecord[]
) {
  const byCode = new Map(existing.map(row => [row.incumbentCode, row]));
  if (byCode.size !== existing.length) throw new Error("Duplicate incumbent codes in database; refresh cancelled.");
  const incoming = new Set(records.map(row => row.incumbentCode));
  if (incoming.size !== records.length) throw new Error("Duplicate incoming incumbent codes; refresh cancelled.");
  const retained = records.flatMap(record => {
    const actual = byCode.get(record.incumbentCode);
    return actual ? [{ record, id: actual.booksellerExecutiveId,
      changed: Object.entries(record).some(([key, value]) => !isDeepStrictEqual(Reflect.get(actual, key), value)) }] : [];
  });
  return { retained, inserted: records.filter(row => !byCode.has(row.incumbentCode)),
    removed: existing.filter(row => !incoming.has(row.incumbentCode)) };
}
