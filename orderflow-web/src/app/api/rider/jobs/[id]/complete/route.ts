import { NextResponse } from "next/server";
import { changeOrderStatus } from "@/lib/data/demo-store";

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await req.json()) as {
      outcome: "DELIVERED" | "DELIVERY_FAILED";
      reason?: string;
      riderName?: string;
    };
    const order = changeOrderStatus({
      orderId: id,
      to: body.outcome,
      actorName: body.riderName ?? "Mahesh Kumara",
      actorRole: "RIDER",
      source: "RIDER",
      note: body.reason,
    });
    return NextResponse.json({ order });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to complete job";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
