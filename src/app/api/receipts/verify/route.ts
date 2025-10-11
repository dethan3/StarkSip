import { NextRequest, NextResponse } from "next/server";
import { getReceiptByInvoiceId } from "@/lib/db/receipts";

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const invoiceId = searchParams.get("invoiceId");

    if (!invoiceId) {
      return NextResponse.json(
        { error: "Invoice ID is required" },
        { status: 400 }
      );
    }

    const receipt = await getReceiptByInvoiceId(invoiceId);

    if (!receipt) {
      return NextResponse.json(
        { error: "Receipt not found" },
        { status: 404 }
      );
    }

    // TODO: Verify on-chain by querying Starknet
    // For now, we just return the database record
    
    return NextResponse.json({ success: true, data: receipt });
  } catch (error) {
    console.error("Error verifying receipt:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
