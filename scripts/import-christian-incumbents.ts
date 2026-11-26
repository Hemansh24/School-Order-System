import { loadEnvConfig } from "@next/env";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { analyseChristianIncumbents, parseChristianIncumbentRows } from "../lib/christian-incumbent-import";
import { prisma } from "../lib/prisma";

loadEnvConfig(process.cwd());
const origin = { sourceSpreadsheetId: "1IVrJWu0wPmvTp-BjCGuWivnm8R3N2VRYEUzouTAgoGs", sourceSheetId: 1992009621 };
const sourceWhere = origin;

async function main() {
  const args = process.argv.slice(2);
  const index = args.indexOf("--file");
  if (index < 0 || !args[index + 1] || args[index + 1].startsWith("--") ||
      args.some((arg, i) => i !== index && i !== index + 1 && arg !== "--apply")) {
    throw new Error("Usage: christian-incumbents:import --file source.json [--apply]");
  }
  const target = new URL(process.env.DATABASE_URL ?? "");
  if (!["localhost", "127.0.0.1", "[::1]"].includes(target.hostname) ||
      (target.port && target.port !== "5432") || target.pathname !== "/school_order_management") {
    throw new Error("Import requires local school_order_management on port 5432.");
  }
  const source = JSON.parse(await readFile(args[index + 1], "utf8"));
  const range = typeof source.range === "string" && /^A1:Z([1-9]\d*)$/.exec(source.range);
  if (source.spreadsheetId !== origin.sourceSpreadsheetId || source.sheetId !== origin.sourceSheetId ||
      source.sheetName !== "Christian-Incumbent" || !range || !Array.isArray(source.values) ||
      source.values.length > Number(range[1])) {
    throw new Error("Expected a verified Christian-Incumbent snapshot starting at row 1.");
  }
  const records = parseChristianIncumbentRows(source.values).map(row => ({ ...origin, ...row }));
  const [existing, groups] = await Promise.all([
    prisma.christianIncumbent.findMany({ where: sourceWhere, orderBy: { sourceSheetRow: "asc" } }),
    prisma.schoolGroup.findMany({ where: { sourceType: "CHRISTIAN" }, select: { groupCode: true, active: true } })
  ]);
  const incoming = new Set(records.map(r => r.sourceSheetRow));
  if (existing.some(r => !incoming.has(r.sourceSheetRow))) {
    throw new Error("Previously imported rows are absent from this snapshot; review before removing records.");
  }
  const byRow = new Map(existing.map(r => [r.sourceSheetRow, r]));
  const differs = (old: object, record: typeof records[number]) =>
    Object.entries(record).some(([key, value]) => !isDeepStrictEqual(Reflect.get(old, key), value));
  const changed = records.filter(r => !byRow.has(r.sourceSheetRow) || differs(byRow.get(r.sourceSheetRow)!, r));
  const groupCodes = new Set(groups.map(g => g.groupCode));
  const unmatched = records.filter(r => !groupCodes.has(r.organisationCode));
  const summary = { mode: args.includes("--apply") ? "apply" : "preview", host: target.hostname,
    database: target.pathname.slice(1), source: { ...origin, sheetName: source.sheetName, range: source.range, fetchedAt: source.fetchedAt },
    analysis: analyseChristianIncumbents(records), existingRows: existing.length,
    inserts: changed.filter(r => !byRow.has(r.sourceSheetRow)).length,
    updates: changed.filter(r => byRow.has(r.sourceSheetRow)).length, unchanged: records.length - changed.length,
    matchedGroupRows: records.length - unmatched.length,
    unmatchedGroupRows: unmatched.length, unmatchedGroupCodes: [...new Set(unmatched.map(r => r.organisationCode))],
    inactiveGroupCodes: [...new Set(records.filter(r => groups.some(g => g.groupCode === r.organisationCode && !g.active)).map(r => r.organisationCode))] };
  console.log(JSON.stringify(summary, null, 2));
  if (!args.includes("--apply")) return;
  const backupDir = "tmp/christian-incumbent-import-" + new Date().toISOString().replace(/[:.]/g, "-");
  await mkdir(backupDir, { recursive: true });
  await writeFile(backupDir + "/before.json", JSON.stringify(existing, null, 2));
  await writeFile(backupDir + "/source.json", JSON.stringify(source));
  await writeFile(backupDir + "/report.json", JSON.stringify(summary, null, 2));
  const saved = await prisma.$transaction(async tx => {
    await tx.$executeRawUnsafe('LOCK TABLE "christian_incumbents" IN SHARE ROW EXCLUSIVE MODE');
    const current = await tx.christianIncumbent.findMany({ where: sourceWhere, orderBy: { sourceSheetRow: "asc" } });
    if (!isDeepStrictEqual(current, existing)) throw new Error("Database changed during import; rolling back.");
    for (const record of changed) await tx.christianIncumbent.upsert({
      where: { sourceSpreadsheetId_sourceSheetId_sourceSheetRow: {
        ...origin, sourceSheetRow: record.sourceSheetRow
      } }, create: record, update: { ...record, importedAt: new Date() }
    });
    const verified = await tx.christianIncumbent.findMany({ where: sourceWhere, orderBy: { sourceSheetRow: "asc" } });
    if (verified.length !== records.length || verified.some((row, i) => differs(row, records[i]))) {
      throw new Error("Source readback mismatch; rolling back.");
    }
    for (const row of verified) {
      const before = byRow.get(row.sourceSheetRow);
      if (before && before.christianIncumbentId !== row.christianIncumbentId) throw new Error("Existing record ID changed; rolling back.");
    }
    return verified;
  }, { timeout: 120000, isolationLevel: "Serializable" });
  await writeFile(backupDir + "/after.json", JSON.stringify(saved, null, 2));
  await writeFile(backupDir + "/verification.json", JSON.stringify({ verifiedRows: saved.length,
    verifiedAllSourceFields: true, verifiedRawValues: true, committed: true }, null, 2));
  console.log(JSON.stringify({ verifiedRows: saved.length, verifiedAllSourceFields: true, backupDir }));
}
main().catch(error => {
  console.error(error instanceof Error ? error.message : "Christian incumbent import failed.");
  process.exitCode = 1;
}).finally(() => prisma.$disconnect());
