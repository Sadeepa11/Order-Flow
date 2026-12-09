import { NextResponse } from "next/server";
import { listOrders } from "@/lib/data/demo-store";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "orderflow-web",
    ordersCount: listOrders().length,
    timestamp: new Date().toISOString(),
  });
}
