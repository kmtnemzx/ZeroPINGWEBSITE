import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({
    subs: 142,
    signals24h: 28,
    winRate: 0.63,
    pnl24h: 18.4,
    status: "online",
    lastSyncISO: new Date().toISOString(),
  });
}