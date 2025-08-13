import { NextRequest, NextResponse } from "next/server";
const KEY = process.env.ZP_INGEST_KEY!;
let calls: any[] = [];
export async function POST(req: NextRequest) {
  if (req.headers.get("x-zp-key") !== KEY) return new NextResponse("Forbidden", { status: 403 });
  const body = await req.json();
  calls.unshift({ id: crypto.randomUUID(), ...body });
  calls = calls.slice(0, 200);
  return NextResponse.json({ ok: true });
}
export async function GET() {
  return NextResponse.json({ ok: true, count: calls.length });
}