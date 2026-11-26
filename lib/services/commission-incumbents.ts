import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type CommissionIncumbentOption = {
  type: "organisation_incumbent" | "christian_incumbent";
  recordId: number; code: string; name: string; organisationCode: string;
  designation: string | null; status: string | null; sourceSheetRow: number;
};

export async function searchCommissionIncumbents(query: string, db: Pick<Prisma.TransactionClient, "organisationIncumbent" | "christianIncumbent"> = prisma): Promise<CommissionIncumbentOption[]> {
  const q = query.trim().slice(0, 100);
  if (q.length < 2) return [];
  const where = {
    OR: ["incumbentCode", "name", "organisationCode"].map(field => ({ [field]: { contains: q, mode: "insensitive" as const } }))
  };
  const [organisational, christian] = await Promise.all([
    db.organisationIncumbent.findMany({ where, take: 25, orderBy: [{ incumbentCode: "asc" }, { sourceSheetRow: "asc" }],
      select: { organisationIncumbentId: true, incumbentCode: true, name: true, organisationCode: true, designation: true, status: true, sourceSheetRow: true } }),
    db.christianIncumbent.findMany({ where, take: 25, orderBy: [{ incumbentCode: "asc" }, { sourceSheetRow: "asc" }],
      select: { christianIncumbentId: true, incumbentCode: true, name: true, organisationCode: true, religiousHierarchy1: true, religiousHierarchy2: true, sourceSheetRow: true } })
  ]);
  return [
    ...organisational.map(r => ({ type: "organisation_incumbent" as const, recordId: r.organisationIncumbentId, code: r.incumbentCode,
      name: r.name, organisationCode: r.organisationCode, designation: r.designation, status: r.status, sourceSheetRow: r.sourceSheetRow })),
    ...christian.map(r => ({ type: "christian_incumbent" as const, recordId: r.christianIncumbentId, code: r.incumbentCode,
      name: r.name, organisationCode: r.organisationCode, designation: [r.religiousHierarchy1, r.religiousHierarchy2].filter(Boolean).join(" / ") || null,
      status: null, sourceSheetRow: r.sourceSheetRow }))
  ];
}
