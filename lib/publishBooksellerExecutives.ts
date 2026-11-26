import { loadEnvConfig } from "@next/env";
import { readFileSync } from "node:fs";
import { connectorConfig, deleteSharedBooksellerExecutive, listSharedBooksellerExecutiveKeys, upsertSharedBooksellerExecutive } from "@dataconnect/admin-generated";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getDataConnect } from "firebase-admin/data-connect";
import { prisma } from "@/lib/prisma";

loadEnvConfig(process.cwd());

function dataConnect() {
  if (!getApps().length) {
    const projectId = process.env.FIREBASE_PROJECT_ID ?? process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "system-order-34c0a";
    const keyFile = process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT_FILE;
    initializeApp(keyFile ? { projectId, credential: cert(JSON.parse(readFileSync(keyFile, "utf8"))) } : { projectId });
  }
  return getDataConnect(connectorConfig);
}

function sourceKey(record: { sourceSpreadsheetId: string; sourceSheetId: number; sourceSheetRow: number }) {
  return JSON.stringify([record.sourceSpreadsheetId, Number(record.sourceSheetId), Number(record.sourceSheetRow)]);
}

export async function publishBooksellerExecutives() {
  const records = await prisma.booksellerExecutive.findMany({
    orderBy: [{ sourceSpreadsheetId: "asc" }, { sourceSheetId: "asc" }, { sourceSheetRow: "asc" }]
  });
  const client = dataConnect();
  for (const record of records) {
    await upsertSharedBooksellerExecutive(client, {
      pbsCode: record.pbsCode,
      incumbentCode: record.incumbentCode,
      name: record.name,
      designation: record.designation,
      contact1: record.contact1,
      contact2: record.contact2,
      email: record.email,
      sourceSpreadsheetId: record.sourceSpreadsheetId,
      sourceSheetId: record.sourceSheetId,
      sourceSheetRow: record.sourceSheetRow,
      sourceValues: record.sourceValues
    });
  }

  const remoteKeys: Array<{ sourceSpreadsheetId: string; sourceSheetId: number; sourceSheetRow: number }> = [];
  for (let offset = 0; ; offset += 500) {
    const { data } = await listSharedBooksellerExecutiveKeys(client, { limit: 500, offset });
    remoteKeys.push(...data.sharedBooksellerExecutives);
    if (data.sharedBooksellerExecutives.length < 500) break;
  }
  const localKeys = new Set(records.map(sourceKey));
  const removed = remoteKeys.filter((record) => !localKeys.has(sourceKey(record)));
  // A bad key comparison must never wipe the shared copy. Normal source cleanup
  // is expected to be small; stop before deleting an unexpectedly large set.
  if (removed.length > Math.max(20, Math.ceil(records.length * 0.1))) {
    throw new Error(`Safety check stopped deletion of ${removed.length} remote bookseller-executive records. The current local source has ${records.length} records.`);
  }
  for (const record of removed) {
    await deleteSharedBooksellerExecutive(client, record);
  }
  return { published: records.length, removed: removed.length };
}
