export const organisationIncumbentHeaders = [
  "Organisation Code",
  "Organisation Name",
  "Date - 1.05.2025\nNew Entry\nLeft\nNew Org.",
  "Year wise",
  "1_Incumbent Code",
  "Status",
  "Incumbent Name",
  "Designation",
  "Contact number",
  "Contact no 2",
  "Email",
  "Address",
  "District, Area",
  "State",
  "Pin",
  "PAN No.",
  "GST No.",
  "Any other Govt. Identification No. Like Adhar Card",
  "RP Honorarium or kick commission to Indvidual/ org",
  "Honorarium + travel Y/N",
  "Only travel Y/N",
  "Bank Account",
  "IFSC Code",
  "Bank name, Details in case of Freelancer"
];
const fields = ["organisationCode","organisationName","entryInformation","year","incumbentCode","status","name","designation","contact1","contact2","email","address","districtArea","state","pin","panNumber","gstNumber","governmentIdentification","honorariumOrCommission","honorariumAndTravel","travelOnly","bankAccount","ifscCode","bankDetails"] as const;
const text = (value: unknown) => String(value ?? "").trim();
const header = (value: unknown) => text(value).replace(/\s+/g, " ").toLowerCase();

export function parseOrganisationIncumbentRows(input: unknown) {
  if (!Array.isArray(input) || !input.length || !input.every(Array.isArray)) {
    throw new Error("Expected source rows including a header.");
  }
  const rows: unknown[][] = input;
  if (organisationIncumbentHeaders.some((expected, i) => header(rows[0][i]) !== header(expected)) ||
      rows[0].slice(24).some(value => text(value))) {
    throw new Error("Organisation Incumbent headers do not match the 24 source columns.");
  }
  const records = rows.slice(1).flatMap((row, index) => {
    const sourceSheetRow = index + 2;
    if (!row.some(value => text(value))) return [];
    if (row.some(value => value !== null && !["string", "number", "boolean"].includes(typeof value))) {
      throw new Error(`Row ${sourceSheetRow}: unsupported cell type.`);
    }
    if (row.slice(24).some(value => text(value))) throw new Error(`Row ${sourceSheetRow}: unexpected extra columns.`);
    const values = Object.fromEntries(fields.map((field, i) => [field, text(row[i]) || null])) as Record<typeof fields[number], string | null>;
    if (!values.organisationCode || !values.incumbentCode || !values.name) {
      throw new Error(`Row ${sourceSheetRow}: organisation code, incumbent code and name are required.`);
    }
    return [{ ...values, organisationCode: values.organisationCode, incumbentCode: values.incumbentCode,
      name: values.name, sourceSheetRow, sourceValues: row as (string | number | boolean | null)[] }];
  });
  if (!records.length) throw new Error("Organisation Incumbent contains no data rows.");
  return records;
}

export function analyseOrganisationIncumbents(records: ReturnType<typeof parseOrganisationIncumbentRows>) {
  const byCode = new Map<string, typeof records>();
  const statuses: Record<string, number> = {};
  for (const row of records) {
    const entries = byCode.get(row.incumbentCode);
    if (entries) entries.push(row); else byCode.set(row.incumbentCode, [row]);
    const status = row.status ?? "(blank)";
    statuses[status] = (statuses[status] ?? 0) + 1;
  }
  return { records: records.length, distinctOrganisationCodes: new Set(records.map(r => r.organisationCode)).size,
    distinctIncumbentCodes: byCode.size, statuses,
    unusualStatusRows: records.filter(r => !/^(active|left)$/i.test(r.status ?? "")).map(r => ({ sourceSheetRow: r.sourceSheetRow, status: r.status })),
    duplicateCodes: [...byCode].filter(([, rows]) => rows.length > 1).map(([incumbentCode, rows]) => ({
      incumbentCode, entries: rows.map(({sourceSheetRow, organisationCode, name}) => ({sourceSheetRow, organisationCode, name}))
    })),
    columnQuality: fields.map(field => ({ field, blanks: records.filter(r => r[field] === null).length,
      placeholders: records.filter(r => /^(x|na|unknown|0)$/i.test(r[field] ?? "")).length }))
  };
}
