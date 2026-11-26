import { loadEnvConfig } from "@next/env";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { parseBooksellerExecutiveRows } from "../lib/bookseller-executive-import";
import { planBooksellerExecutiveRefresh } from "../lib/bookseller-executive-refresh";
import { prisma } from "../lib/prisma";

loadEnvConfig(process.cwd());

const sources = [
  { spreadsheetId: "1BZjfQ7JeK72Fc7aU3TZ8h6ZMmCNtTYT7JyWWM4x6hRE", sheetId: 485086527, sheetName: "Bookseller Incumbent" },
  { spreadsheetId: "1IVrJWu0wPmvTp-BjCGuWivnm8R3N2VRYEUzouTAgoGs", sheetId: 2010276362, sheetName: "Bookseller-Incumbent" }
];
async function main() {
  const target = new URL(process.env.DATABASE_URL ?? "");
  if (!["localhost", "127.0.0.1", "[::1]"].includes(target.hostname)) throw new Error("This importer only supports local PostgreSQL hosts.");
  const index = process.argv.indexOf("--file");
  if (index < 0 || !process.argv[index + 1]) throw new Error("--file requires a saved sheet JSON path.");
  const source = JSON.parse(await readFile(process.argv[index + 1], "utf8"));
  const origin = sources.find(s => s.spreadsheetId === source.spreadsheetId && s.sheetId === source.sheetId && s.sheetName === source.sheetName);
  const range = typeof source.range === "string" && /^A1:(?:Z|AA)([1-9]\d*)$/.exec(source.range);
  if (!origin || !range || !Array.isArray(source.values) || source.values.length > Number(range[1])) {
    throw new Error("Expected a verified Bookseller Incumbent tab snapshot starting at row 1.");
  }
  const records = parseBooksellerExecutiveRows(source.values).map(row => ({
    ...row, sourceSpreadsheetId: origin.spreadsheetId, sourceSheetId: origin.sheetId
  }));
  const apply = process.argv.includes("--apply");
  if (apply && !process.argv.includes("--replace-source")) throw new Error("Applying an exact refresh requires --replace-source.");
  const [existing, preBooksellers] = await Promise.all([
    prisma.booksellerExecutive.findMany({ orderBy: { booksellerExecutiveId: "asc" } }),
    prisma.preBookseller.findMany({ select: { pbsCode: true } })
  ]);
  if (existing.some(row => !sources.some(s => s.spreadsheetId === row.sourceSpreadsheetId && s.sheetId === row.sourceSheetId))) {
    throw new Error("Unexpected executive source in database; refresh cancelled.");
  }
  const plan = planBooksellerExecutiveRefresh(existing, records);
  const removedIds = plan.removed.map(row => row.booksellerExecutiveId);
  const removedReferences = () => ({ commissionBooksellerExecutiveId: { in: removedIds } });
  if (await prisma.orderSheet1.count({ where: removedReferences() })) throw new Error("An executive proposed for removal is referenced by an order.");
  const pbsCodes = new Set(preBooksellers.map(row => row.pbsCode));
  const unmatched = records.filter(row => !pbsCodes.has(row.pbsCode));
  const summary = { mode: apply ? "apply" : "preview", host: target.hostname, database: target.pathname.slice(1),
    records: records.length, distinctIncumbentCodes: records.length, repeatedIncumbentCodes: 0,
    replaceSource: true, retained: plan.retained.length, updated: plan.retained.filter(row => row.changed).length,
    removed: plan.removed.length, inserted: plan.inserted.length,
    matchedPbsRows: records.length - unmatched.length, unmatchedPbsRows: unmatched.length,
    unmatchedPbsCodes: [...new Set(unmatched.map(row => row.pbsCode))] };
  console.log(JSON.stringify(summary, null, 2));
  if (!apply) return;
  const backupDir = "tmp/bookseller-executive-import-" + new Date().toISOString().replace(/[:.]/g, "-");
  await mkdir(backupDir, { recursive: true });
  await writeFile(backupDir + "/before.json", JSON.stringify(existing, null, 2));
  await writeFile(backupDir + "/source.json", JSON.stringify(source));
  await writeFile(backupDir + "/report.json", JSON.stringify({ ...summary,
    removedCodes: plan.removed.map(row => row.incumbentCode), insertedCodes: plan.inserted.map(row => row.incumbentCode) }, null, 2));
  const verified = await prisma.$transaction(async tx => {
    await tx.$executeRawUnsafe('LOCK TABLE "order_sheet_1", "bookseller_executives" IN SHARE ROW EXCLUSIVE MODE');
    const current = await tx.booksellerExecutive.findMany({ orderBy: { booksellerExecutiveId: "asc" } });
    if (!isDeepStrictEqual(current, existing)) throw new Error("Database changed since preview; rolling back.");
    if (await tx.orderSheet1.count({ where: removedReferences() })) throw new Error("Removal would break an order reference; rolling back.");
    await tx.booksellerExecutive.deleteMany({ where: { booksellerExecutiveId: { in: removedIds } } });
    if (plan.retained.some(row => row.changed)) {
      // Free unique source-row keys before reordering; temporary positions never commit.
      await tx.$executeRawUnsafe('UPDATE "bookseller_executives" SET "source_sheet_row" = -"bookseller_executive_id"');
      const baseline = new Map(existing.map(row => [row.booksellerExecutiveId, row]));
      for (const { id, record, changed } of plan.retained) await tx.booksellerExecutive.update({
        where: { booksellerExecutiveId: id }, data: { ...record, syncedAt: changed ? new Date() : baseline.get(id)!.syncedAt }
      });
    }
    for (const record of plan.inserted) await tx.booksellerExecutive.create({ data: record });
    const saved = await tx.booksellerExecutive.findMany();
    if (saved.length !== records.length) throw new Error("Row count differs after replacement; rolling back.");
    const byCode = new Map(saved.map(row => [row.incumbentCode, row]));
    if (byCode.size !== saved.length) throw new Error("Duplicate codes after replacement; rolling back.");
    for (const expected of records) {
      const actual = byCode.get(expected.incumbentCode);
      if (!actual || Object.entries(expected).some(([key, value]) => !isDeepStrictEqual(Reflect.get(actual, key), value))) {
        throw new Error("Readback failed for source row " + expected.sourceSheetRow + "; rolling back.");
      }
    }
    for (const { id, record } of plan.retained) {
      if (byCode.get(record.incumbentCode)?.booksellerExecutiveId !== id) throw new Error("Executive ID changed; rolling back.");
    }
    return saved.length;
  }, { timeout: 120000 });
  console.log(JSON.stringify({ verifiedRows: verified, preservedIds: plan.retained.length, backupDir }));
}
main().catch(error => {
  console.error(error instanceof Error ? error.message : "Bookseller executive import failed.");
  process.exitCode = 1;
}).finally(() => prisma.$disconnect());
