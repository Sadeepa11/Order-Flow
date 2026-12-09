import { NextResponse } from "next/server";
import { changeOrderStatus } from "@/lib/data/demo-store";
import { OrderStatus, UserRole } from "@/lib/orders/types";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await req.json()) as {
      status: OrderStatus;
      note?: string;
      actorName?: string;
      actorRole?: UserRole;
    };
    const order = changeOrderStatus({
      orderId: id,
      to: body.status,
      note: body.note,
      actorName: body.actorName,
      actorRole: body.actorRole,
    });
    return NextResponse.json({ order });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update status";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
