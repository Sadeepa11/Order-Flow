import { NextResponse } from "next/server";
import { getOrderByTrackingToken } from "@/lib/data/demo-store";

export async function GET(
  _req: Request,
  context: { params: Promise<{ token: string }> }
) {
  const { token } = await context.params;
  const order = getOrderByTrackingToken(token);
  if (!order) {
    return NextResponse.json({ error: "Tracking link not found" }, { status: 404 });
  }

  // Mask phone and full street for public view (Section 8.1)
  const maskedPhone = `${order.customerPhone.slice(0, 3)} *** ${order.customerPhone.slice(-4)}`;
  return NextResponse.json({
    number: order.number,
    status: order.status,
    city: order.city,
    customerFirstName: order.customerName.split(" ")[0],
    maskedPhone,
    carrier: order.delivery.courierName ?? "OrderFlow Rider",
    waybillNo: order.delivery.waybillNo ?? order.number,
    codAmount: order.paymentMethod === "COD" ? order.total : 0,
    eta: order.delivery.eta ?? "Arriving soon",
    items: order.items.map((i) => ({ name: i.name, qty: i.qty })),
    events: order.events.map((e) => ({
      to: e.to,
      createdAt: e.createdAt,
      note: e.note,
    })),
  });
}
