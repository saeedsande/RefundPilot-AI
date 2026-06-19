import { NextResponse } from "next/server";
import { processRefund } from "@/lib/agent";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { orderId } = body;

    const result = await processRefund(orderId);

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to process refund",
      },
      {
        status: 500,
      }
    );
  }
}