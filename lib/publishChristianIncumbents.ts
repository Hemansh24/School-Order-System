import { loadEnvConfig } from "@next/env";
import { readFileSync } from "node:fs";
import { connectorConfig, upsertSharedChristianIncumbent } from "@dataconnect/admin-generated";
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

export async function publishChristianIncumbents() {
  const records = await prisma.christianIncumbent.findMany({
    orderBy: [{ sourceSpreadsheetId: "asc" }, { sourceSheetId: "asc" }, { sourceSheetRow: "asc" }]
  });
  const client = dataConnect();
  for (const record of records) {
    await upsertSharedChristianIncumbent(client, {
      organisationCode: record.organisationCode,
      incumbentCode: record.incumbentCode,
      name: record.name,
      religiousHierarchy1: record.religiousHierarchy1,
      religiousHierarchy2: record.religiousHierarchy2,
      contact1: record.contact1,
      contact2: record.contact2,
      email: record.email,
      sourceSpreadsheetId: record.sourceSpreadsheetId,
      sourceSheetId: record.sourceSheetId,
      sourceSheetRow: record.sourceSheetRow,
      sourceValues: record.sourceValues,
      importedAt: record.importedAt.toISOString()
    });
  }
  return { published: records.length };
}
