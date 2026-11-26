export type ExecutiveSource = "executive" | "bookseller" | "christian";
export type ExecutiveIdentity = { incumbentCode?: string | null; executiveSource?: ExecutiveSource; booksellerExecutiveId?: number | null; christianIncumbentId?: number | null };
export function allowedExecutiveSources(context: { booksellerBilling: boolean; christianBilling: boolean; christianEndUsers: boolean }): ExecutiveSource[] {
  if (context.christianBilling || context.christianEndUsers) return ["executive", "christian"];
  return context.booksellerBilling ? ["executive", "bookseller"] : ["executive"];
}
export function executiveIdentity(value: ExecutiveIdentity) {
  const source = value.executiveSource ?? "executive";
  return source + ":" + (source === "bookseller" ? value.booksellerExecutiveId : source === "christian" ? value.christianIncumbentId : value.incumbentCode);
}

type Option = ExecutiveIdentity & { incumbentCode: string; name: string; context?: string };
export function eligibleExecutiveOptions(base: Option[], booksellers: { incumbentCode: string; name: string; booksellerExecutiveId: number; pbsCode: string }[],
  christians: { incumbentCode: string; name: string; christianIncumbentId: number; organisationCode: string; religiousHierarchy1: string | null; religiousHierarchy2: string | null; sourceSheetRow: number }[],
  sources: ExecutiveSource[]): Option[] {
  return [...base,
    ...(sources.includes("bookseller") ? booksellers.map(row => ({ incumbentCode: row.incumbentCode, name: row.name,
      executiveSource: "bookseller" as const, booksellerExecutiveId: row.booksellerExecutiveId, context: `Bookseller · ${row.pbsCode}` })) : []),
    ...(sources.includes("christian") ? christians.map(row => ({ incumbentCode: row.incumbentCode, name: row.name,
      executiveSource: "christian" as const, christianIncumbentId: row.christianIncumbentId,
      context: `Christian · ${row.organisationCode} · ${row.religiousHierarchy2 || row.religiousHierarchy1 || ""} · Row ${row.sourceSheetRow}` })) : [])
  ];
}
