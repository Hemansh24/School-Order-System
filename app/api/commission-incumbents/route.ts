import { NextResponse } from "next/server";
import { searchCommissionIncumbents } from "@/lib/services/commission-incumbents";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    return NextResponse.json({ options: await searchCommissionIncumbents(new URL(request.url).searchParams.get("q") ?? "") },
      { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Unable to search incumbents. Please retry." }, { status: 500 });
  }
}
