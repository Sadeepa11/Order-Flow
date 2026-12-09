import { NextResponse } from "next/server";
import { convertLeadToOrder } from "@/lib/data/demo-store";

export async function POST(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const order = convertLeadToOrder(id);
    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Lead conversion failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
