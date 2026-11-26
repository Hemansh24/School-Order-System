import { loadEnvConfig } from "@next/env";
import { readFileSync } from "node:fs";
import { connectorConfig, listSharedOrderSchoolExecutives, upsertSharedOrderSchoolExecutive } from "@dataconnect/admin-generated";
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

export async function publishOrderSchoolExecutives() {
  const records = await prisma.orderSchoolExecutive.findMany({ orderBy: [{ orderSheet1Id: "asc" }, { schoolCode: "asc" }] });
  const client = dataConnect();
  for (const record of records) {
    await upsertSharedOrderSchoolExecutive(client, {
      orderSheet1Id: record.orderSheet1Id,
      schoolCode: record.schoolCode,
      incumbentCode: record.incumbentCode,
      name: record.name,
      executiveSource: record.executiveSource,
      booksellerExecutiveId: record.booksellerExecutiveId,
      christianIncumbentId: record.christianIncumbentId
    });
  }
  let remote = 0;
  for (let offset = 0; ; offset += 500) {
    const { data } = await listSharedOrderSchoolExecutives(client, { limit: 500, offset });
    remote += data.sharedOrderSchoolExecutives.length;
    if (data.sharedOrderSchoolExecutives.length < 500) break;
  }
  return { published: records.length, remote };
}
