type Cell = string | number | boolean | null;

export function parseBooksellerExecutiveRows(input: unknown) {
  if (!Array.isArray(input) || !input.every(row => Array.isArray(row)
    && row.every(cell => cell === null || ["string", "number", "boolean"].includes(typeof cell)))) {
    throw new Error("Expected a JSON array of sheet rows containing plain cell values.");
  }
  const rows = input as Cell[][];
  const text = (value: Cell | undefined) => value == null ? "" : String(value).trim();
  const labels = (rows[0] ?? []).map(value => text(value).toLowerCase());
  const column = (...aliases: string[]) => {
    const matches = labels.flatMap((label, index) => aliases.includes(label) ? [index] : []);
    if (!matches.length) throw new Error(`Missing column: ${aliases[0]}`);
    if (matches.length > 1) throw new Error(`Ambiguous column: ${aliases[0]}`);
    return matches[0];
  };
  const columns = {
    pbsCode: column("pre_bs_code"), incumbentCode: column("incumbent code", "3_bookseller incumbent code - 672"),
    name: column("name", "name of incumbent"), designation: column("designation"),
    contact1: column("contact 1", "contact number"), contact2: column("contact 2", "contact"),
    email: column("mail id", "email id")
  };
  const seenCodes = new Set<string>();
  const records = rows.slice(1).flatMap((row, offset) => {
    if (!row.some(cell => text(cell))) return [];
    const sourceSheetRow = offset + 2;
    const pbsCode = text(row[columns.pbsCode]);
    const incumbentCode = text(row[columns.incumbentCode]);
    const name = text(row[columns.name]);
    if (!pbsCode || !incumbentCode || !name) {
      throw new Error(`Row ${sourceSheetRow}: PBS code, incumbent code and name are required.`);
    }
    if (seenCodes.has(incumbentCode)) throw new Error(`Row ${sourceSheetRow}: Duplicate incumbent code ${incumbentCode}`);
    seenCodes.add(incumbentCode);
    return [{ pbsCode, incumbentCode, name, designation: text(row[columns.designation]) || null,
      contact1: text(row[columns.contact1]) || null, contact2: text(row[columns.contact2]) || null,
      email: text(row[columns.email]) || null,
      sourceSheetRow, sourceValues: row.filter((_, index) => !["aadhaar card no.", "aadhar card no."].includes(labels[index])) }];
  });
  if (!records.length) throw new Error("No bookseller executive records found; import cancelled.");
  return records;
}
