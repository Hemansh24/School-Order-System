import { connectorConfig, listSharedChristianIncumbents, type ListSharedChristianIncumbentsData } from "@dataconnect/generated";
import { getApp, getApps, initializeApp } from "firebase/app";
import { getDataConnect } from "firebase/data-connect";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const PAGE_SIZE = 500;
const projectId = process.env.FIREBASE_PROJECT_ID ?? process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "system-order-34c0a";

function dataConnect() {
  return getDataConnect(getApps().length ? getApp() : initializeApp({ projectId }), connectorConfig);
}

async function listAll() {
  const records: ListSharedChristianIncumbentsData["sharedChristianIncumbents"] = [];
  const client = dataConnect();
  for (let offset = 0; ; offset += PAGE_SIZE) {
    const { data } = await listSharedChristianIncumbents(client, { limit: PAGE_SIZE, offset });
    records.push(...data.sharedChristianIncumbents);
    if (data.sharedChristianIncumbents.length < PAGE_SIZE) return records;
  }
}

export async function replaceChristianIncumbentsWithSharedData() {
  const records = await listAll();
  if (!records.length) throw new Error("No shared Christian-incumbent rows were returned from Data Connect. Ask an administrator to publish the Christian incumbent directory.");
  await prisma.$transaction(async (tx) => {
    await tx.christianIncumbent.deleteMany();
    await tx.christianIncumbent.createMany({ data: records.map((record) => ({
      organisationCode: record.organisationCode,
      incumbentCode: record.incumbentCode,
      name: record.name,
      religiousHierarchy1: record.religiousHierarchy1 ?? null,
      religiousHierarchy2: record.religiousHierarchy2 ?? null,
      contact1: record.contact1 ?? null,
      contact2: record.contact2 ?? null,
      email: record.email ?? null,
      sourceSpreadsheetId: record.sourceSpreadsheetId,
      sourceSheetId: record.sourceSheetId,
      sourceSheetRow: record.sourceSheetRow,
      sourceValues: record.sourceValues as Prisma.InputJsonValue,
      importedAt: new Date(record.importedAt)
    })) });
  });
  return { replaced: records.length };
}
