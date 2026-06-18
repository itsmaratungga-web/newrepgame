import { NextResponse } from "next/server";
import { getSession } from "@/lib/admin/auth";
import { getAdsConfig, saveAdsConfig } from "@/lib/admin/storage";

export async function GET() {
  if (!(await getSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(await getAdsConfig());
}

export async function PUT(request: Request) {
  if (!(await getSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const config = await saveAdsConfig(body);
  return NextResponse.json(config);
}
