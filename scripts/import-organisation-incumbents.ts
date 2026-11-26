import { loadEnvConfig } from "@next/env";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { analyseOrganisationIncumbents, parseOrganisationIncumbentRows } from "../lib/organisation-incumbent-import";
import { prisma } from "../lib/prisma";

loadEnvConfig(process.cwd());
const origin = { sourceSpreadsheetId: "1IVrJWu0wPmvTp-BjCGuWivnm8R3N2VRYEUzouTAgoGs", sourceSheetId: 774531725 };

async function main() {
  const args = process.argv.slice(2);
  const index = args.indexOf("--file");
  if (index < 0 || !args[index + 1] || args[index + 1].startsWith("--") ||
      args.some((arg, i) => i !== index && i !== index + 1 && arg !== "--apply")) {
    throw new Error("Usage: organisation-incumbents:import --file source.json [--apply]");
  }
  const target = new URL(process.env.DATABASE_URL ?? "");
  if (!["localhost", "127.0.0.1", "[::1]"].includes(target.hostname) ||
      (target.port && target.port !== "5432") || target.pathname !== "/school_order_management") {
    throw new Error("Import requires local school_order_management on port 5432.");
  }
  const source = JSON.parse(await readFile(args[index + 1], "utf8"));
  const range = typeof source.range === "string" && /^A1:Z([1-9]\d*)$/.exec(source.range);
  if (source.spreadsheetId !== origin.sourceSpreadsheetId || source.sheetId !== origin.sourceSheetId ||
      source.sheetName !== "Organisation Incumbent" || !range || !Array.isArray(source.values) ||
      source.values.length > Number(range[1])) {
    throw new Error("Expected a verified Organisation Incumbent snapshot starting at row 1.");
  }
  const records = parseOrganisationIncumbentRows(source.values).map(row => ({ ...origin, ...row }));
  const [existing, organisations] = await Promise.all([
    prisma.organisationIncumbent.findMany({ where: origin, orderBy: { sourceSheetRow: "asc" } }),
    prisma.organisation.findMany({ select: { prCode: true } })
  ]);
  const incoming = new Set(records.map(r => r.sourceSheetRow));
  if (existing.some(r => !incoming.has(r.sourceSheetRow))) {
    throw new Error("Previously imported rows are absent from this snapshot; review before removing records.");
  }
  const byRow = new Map(existing.map(r => [r.sourceSheetRow, r]));
  const differs = (old: object, record: typeof records[number]) =>
    Object.entries(record).some(([key, value]) => !isDeepStrictEqual(Reflect.get(old, key), value));
  const inserts = records.filter(r => !byRow.has(r.sourceSheetRow));
  const updates = records.filter(r => byRow.has(r.sourceSheetRow) && differs(byRow.get(r.sourceSheetRow)!, r));
  const organisationCodes = new Set(organisations.map(r => r.prCode));
  const unmatched = records.filter(r => !organisationCodes.has(r.organisationCode));
  const summary = { mode: args.includes("--apply") ? "apply" : "preview", host: target.hostname,
    database: target.pathname.slice(1), source: { ...origin, sheetName: source.sheetName, range: source.range, fetchedAt: source.fetchedAt },
    analysis: analyseOrganisationIncumbents(records), existingRows: existing.length,
    inserts: inserts.length, updates: updates.length, unchanged: records.length - inserts.length - updates.length,
    matchedOrganisationRows: records.length - unmatched.length, unmatchedOrganisationRows: unmatched.length,
    unmatchedOrganisationCodes: [...new Set(unmatched.map(r => r.organisationCode))] };
  console.log(JSON.stringify(summary, null, 2));
  if (!args.includes("--apply")) return;
  const backupDir = "tmp/organisation-incumbent-import-" + new Date().toISOString().replace(/[:.]/g, "-");
  await mkdir(backupDir, { recursive: true });
  await writeFile(backupDir + "/before.json", JSON.stringify(existing));
  await writeFile(backupDir + "/source.json", JSON.stringify(source));
  await writeFile(backupDir + "/report.json", JSON.stringify(summary, null, 2));
  const saved = await prisma.$transaction(async tx => {
    await tx.$executeRawUnsafe('LOCK TABLE "organisation_incumbents" IN SHARE ROW EXCLUSIVE MODE');
    const current = await tx.organisationIncumbent.findMany({ where: origin, orderBy: { sourceSheetRow: "asc" } });
    if (!isDeepStrictEqual(current, existing)) throw new Error("Database changed during import; rolling back.");
    for (let i = 0; i < inserts.length; i += 500) {
      await tx.organisationIncumbent.createMany({ data: inserts.slice(i, i + 500) });
    }
    for (const record of updates) await tx.organisationIncumbent.update({
      where: { sourceSpreadsheetId_sourceSheetId_sourceSheetRow: { ...origin, sourceSheetRow: record.sourceSheetRow } },
      data: { ...record, importedAt: new Date() }
    });
    const verified = await tx.organisationIncumbent.findMany({ where: origin, orderBy: { sourceSheetRow: "asc" } });
    if (verified.length !== records.length || verified.some((row, i) => differs(row, records[i]))) {
      throw new Error("Source readback mismatch; rolling back.");
    }
    for (const row of verified) {
      const before = byRow.get(row.sourceSheetRow);
      if (before && before.organisationIncumbentId !== row.organisationIncumbentId) {
        throw new Error("Existing record ID changed; rolling back.");
      }
    }
    return verified;
  }, { timeout: 300000, isolationLevel: "Serializable" });
  await writeFile(backupDir + "/after.json", JSON.stringify(saved));
  await writeFile(backupDir + "/verification.json", JSON.stringify({ verifiedRows: saved.length,
    verifiedAllSourceFields: true, verifiedRawValues: true, preservedIds: existing.length, committed: true }, null, 2));
  console.log(JSON.stringify({ verifiedRows: saved.length, verifiedAllSourceFields: true, backupDir }));
}
main().catch(error => {
  console.error(error instanceof Error ? error.message : "Organisation incumbent import failed.");
  process.exitCode = 1;
}).finally(() => prisma.$disconnect());
