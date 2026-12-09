import { NextResponse } from "next/server";
import { getRiderJobs } from "@/lib/data/demo-store";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const riderId = searchParams.get("riderId") ?? "rid-1";
  const data = getRiderJobs(riderId);
  return NextResponse.json(data);
}
