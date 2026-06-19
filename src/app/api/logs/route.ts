import { NextResponse } from "next/server";
import { reasoningLogs } from "@/lib/reasoning";

export async function GET() {
  return NextResponse.json(reasoningLogs);
}