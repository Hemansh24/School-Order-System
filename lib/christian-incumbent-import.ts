const headers = ["organisation code", "christian inc_code", "incumbent name",
  "religious hierarchy", "religious hierarchy", "contact no-1", "contact no-2", "e-mail"];
const text = (value: unknown) => String(value ?? "").trim();
const header = (value: unknown) => text(value).replace(/\s+/g, " ").toLowerCase();

export function parseChristianIncumbentRows(input: unknown) {
  if (!Array.isArray(input) || !input.length || !input.every(Array.isArray)) {
    throw new Error("Expected source rows including a header.");
  }
  const rows: unknown[][] = input;
  if (headers.some((expected, index) => header(rows[0][index]) !== expected) ||
      rows[0].slice(8).some(value => text(value))) {
    throw new Error("Christian-Incumbent headers do not match the eight source columns.");
  }
  const records = rows.slice(1).flatMap((row, index) => {
    const sourceSheetRow = index + 2;
    if (!row.some(value => text(value))) return [];
    if (row.some(value => value !== null && !["string", "number", "boolean"].includes(typeof value))) {
      throw new Error(`Row ${sourceSheetRow}: unsupported cell type.`);
    }
    if (row.slice(8).some(value => text(value))) throw new Error(`Row ${sourceSheetRow}: unexpected extra columns.`);
    const values = Array.from({ length: 8 }, (_, i) => text(row[i]) || null);
    const [organisationCode, incumbentCode, name, religiousHierarchy1, religiousHierarchy2, contact1, contact2, email] = values;
    if (!organisationCode || !incumbentCode || !name) throw new Error(`Row ${sourceSheetRow}: organisation code, incumbent code and name are required.`);
    if (!/^C\d+-\d+$/.test(organisationCode) || !/^IN-C\d+$/.test(incumbentCode)) {
      throw new Error(`Row ${sourceSheetRow}: unexpected organisation or incumbent code.`);
    }
    return [{ organisationCode, incumbentCode, name, religiousHierarchy1, religiousHierarchy2,
      contact1, contact2, email, sourceSheetRow, sourceValues: row as (string | number | boolean | null)[] }];
  });
  if (!records.length) throw new Error("Christian-Incumbent contains no data rows.");
  return records;
}

export function analyseChristianIncumbents(records: ReturnType<typeof parseChristianIncumbentRows>) {
  const byCode = new Map<string, typeof records>();
  for (const record of records) byCode.set(record.incumbentCode, [...(byCode.get(record.incumbentCode) ?? []), record]);
  const placeholder = (value: string | null) => value !== null && /^(x|na|unknown|0)$/i.test(value);
  const fields = ["organisationCode", "incumbentCode", "name", "religiousHierarchy1", "religiousHierarchy2", "contact1", "contact2", "email"] as const;
  return { records: records.length, distinctOrganisationCodes: new Set(records.map(r => r.organisationCode)).size,
    distinctIncumbentCodes: byCode.size,
    duplicateCodes: [...byCode].filter(([, rows]) => rows.length > 1).map(([incumbentCode, rows]) => ({
      incumbentCode, entries: rows.map(({ sourceSheetRow, organisationCode, name }) => ({ sourceSheetRow, organisationCode, name }))
    })),
    columnQuality: fields.map(field => ({ field, blanks: records.filter(r => r[field] === null).length,
      placeholders: records.filter(r => placeholder(r[field])).length })),
    emailInContactRows: records.filter(r => /@/.test((r.contact1 ?? "") + " " + (r.contact2 ?? ""))).map(r => r.sourceSheetRow),
    notes: ["Both hierarchy columns are retained in source order; the second commonly contains a role or designation.",
      "Blank cells become null; X, NA, Unknown and 0 are retained as source text.",
      "Contact cells remain text, including multiline phone/email mixtures; no inferred contact splitting.",
      "Duplicate codes are retained using spreadsheet/tab/row identity. Raw cell values are also preserved."] };
}
