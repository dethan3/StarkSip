import { createClient } from "@/lib/supabase/server";
import { Receipt } from "@/lib/types/database";

export async function createReceipt(params: {
  invoice_id: string;
  tip_id: string;
  receipt_url?: string;
}): Promise<Receipt | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("receipts")
    .insert({
      invoice_id: params.invoice_id,
      tip_id: params.tip_id,
      receipt_url: params.receipt_url || null,
      verified: false,
    })
    .select()
    .single();

  if (error) {
    console.error("Error creating receipt:", error);
    return null;
  }

  return data as Receipt;
}

export async function getReceiptByInvoiceId(
  invoiceId: string
): Promise<Receipt | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("receipts")
    .select("*")
    .eq("invoice_id", invoiceId)
    .single();

  if (error || !data) {
    return null;
  }

  return data as Receipt;
}

export async function getReceiptByTipId(tipId: string): Promise<Receipt | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("receipts")
    .select("*")
    .eq("tip_id", tipId)
    .single();

  if (error || !data) {
    return null;
  }

  return data as Receipt;
}

export async function verifyReceipt(invoiceId: string): Promise<boolean> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("receipts")
    .update({ verified: true })
    .eq("invoice_id", invoiceId);

  return !error;
}

// Generate unique invoice ID
export function generateInvoiceId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `INV-${timestamp}-${random}`.toUpperCase();
}
