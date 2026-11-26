import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { CreateOrderInput } from "@/lib/validation/orders";
import { allowedExecutiveSources, executiveIdentity } from "@/lib/executive-eligibility";

export async function getExecutiveReferenceData() {
  const [executives, defaults, organisations, booksellerExecutives, christianExecutives, christianGroups] = await Promise.all([
    prisma.executive.findMany({ select: { incumbentCode: true, name: true }, orderBy: { name: "asc" } }),
    prisma.schoolExecutiveDefault.findMany(),
    prisma.organisation.findMany({ select: { prCode: true, ptCode: true } }),
    prisma.booksellerExecutive.findMany({
      select: { booksellerExecutiveId: true, incumbentCode: true, name: true, pbsCode: true, contact1: true, contact2: true },
      orderBy: [{ name: "asc" }, { sourceSheetRow: "asc" }]
    }),
    prisma.christianIncumbent.findMany({
      select: { christianIncumbentId: true, incumbentCode: true, name: true, organisationCode: true, religiousHierarchy1: true, religiousHierarchy2: true, sourceSheetRow: true },
      orderBy: [{ name: "asc" }, { sourceSheetRow: "asc" }]
    }),
    prisma.schoolGroup.findMany({ where: { sourceType: "CHRISTIAN" }, select: { groupCode: true } })
  ]);
  const byPr = new Map(defaults.map(row => [row.prCode, row]));
  return { executives, booksellerExecutives, christianExecutives, christianExecutiveGroupCodes: christianGroups.map(group => group.groupCode), executiveDefaults: organisations.flatMap(org => {
    const value = byPr.get(org.prCode);
    return value ? [org.prCode, org.ptCode].filter((code): code is string => !!code)
      .map(schoolCode => ({ schoolCode, incumbentCode: value.incumbentCode, name: value.name,
        executiveSource: value.executiveSource, booksellerExecutiveId: value.booksellerExecutiveId, christianIncumbentId: value.christianIncumbentId })) : [];
  }) };
}

export async function saveOrderExecutives(tx: Prisma.TransactionClient, orderSheet1Id: number, input: CreateOrderInput) {
  // Missing payload from older callers preserves assignments on retained schools.
  if (input.schoolExecutives === undefined) {
    const codes = [...input.descriptiveRows, ...input.combinedSchools].map(row => row.schoolCode);
    await tx.orderSchoolExecutive.deleteMany({ where: { orderSheet1Id, schoolCode: { notIn: codes } } });
    return;
  }
  const groupCodes = [input.sheet1.billingToCode, input.sheet1.endUserGroupCode].filter((code): code is string => !!code);
  const christianGroups = await tx.schoolGroup.findMany({ where: { groupCode: { in: groupCodes }, sourceType: "CHRISTIAN" }, select: { groupCode: true } });
  const christianCodes = new Set(christianGroups.map(group => group.groupCode));
  const allowed = allowedExecutiveSources({ booksellerBilling: input.sheet1.billingToType === "vendor",
    christianBilling: christianCodes.has(input.sheet1.billingToCode ?? ""),
    christianEndUsers: input.sheet1.orderType === "descriptive" && ["multiple_group", "allocated_group"].includes(input.sheet1.descriptiveMode ?? "") && christianCodes.has(input.sheet1.endUserGroupCode ?? "") });
  const resolved = [];
  for (const assignment of input.schoolExecutives) {
    let name = assignment.name;
    const executiveSource = assignment.incumbentCode ? assignment.executiveSource ?? "executive" : "executive";
    if (assignment.incumbentCode && !allowed.includes(executiveSource)) throw new Error("This executive source is not available for the selected billing party and end users. Select another executive.");
    const booksellerExecutiveId = executiveSource === "bookseller" ? assignment.booksellerExecutiveId ?? null : null;
    const christianIncumbentId = executiveSource === "christian" ? assignment.christianIncumbentId ?? null : null;
    if (assignment.incumbentCode) {
      const saved = await tx.orderSchoolExecutive.findUnique({ where: { orderSheet1Id_schoolCode: { orderSheet1Id, schoolCode: assignment.schoolCode } } });
      if (!assignment.updateDefault && saved?.incumbentCode === assignment.incumbentCode &&
          executiveIdentity(saved) === executiveIdentity({ ...assignment, executiveSource })) name = saved.name;
      else {
        const executive = executiveSource === "bookseller"
          ? booksellerExecutiveId ? await tx.booksellerExecutive.findUnique({ where: { booksellerExecutiveId } }) : null
          : executiveSource === "christian"
          ? christianIncumbentId ? await tx.christianIncumbent.findUnique({ where: { christianIncumbentId } }) : null
          : await tx.executive.findUnique({ where: { incumbentCode: assignment.incumbentCode } });
        if (!executive || executive.incumbentCode !== assignment.incumbentCode) throw new Error(`Unknown or mismatched incumbent: ${assignment.incumbentCode}`);
        name = executive.name;
      }
    }
    const data = { schoolCode: assignment.schoolCode, incumbentCode: assignment.incumbentCode ?? null, name,
      executiveSource, booksellerExecutiveId, christianIncumbentId };
    resolved.push(data);
    if (assignment.updateDefault) {
      const org = await tx.organisation.findFirst({ where: { OR: [{ prCode: data.schoolCode }, { ptCode: data.schoolCode }] }, select: { prCode: true } });
      if (!org) throw new Error(`Cannot save the executive default: organisation not found for ${data.schoolCode}.`);
      if (!name) await tx.schoolExecutiveDefault.deleteMany({ where: { prCode: org.prCode } });
      else {
        const value = { incumbentCode: data.incumbentCode, name, executiveSource, booksellerExecutiveId, christianIncumbentId };
        await tx.schoolExecutiveDefault.upsert({ where: { prCode: org.prCode }, create: { prCode: org.prCode, ...value }, update: value });
      }
    }
  }
  await tx.orderSchoolExecutive.deleteMany({ where: { orderSheet1Id } });
  const nonblank = resolved.filter(row => row.name);
  if (nonblank.length) await tx.orderSchoolExecutive.createMany({ data: nonblank.map(row => ({ ...row, orderSheet1Id })) });
}
