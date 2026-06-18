import { NextResponse } from "next/server";
import { login } from "@/lib/admin/auth";

export async function POST(request: Request) {
  const { username, password } = await request.json();
  const ok = await login(username, password);
  if (!ok) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }
  return NextResponse.json({ success: true });
}
