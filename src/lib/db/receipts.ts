import prisma from "@/lib/prisma";
import { Receipt } from "@/types";
import { nanoid } from "nanoid";

export interface CreateReceiptInput {
  tipId: string;
  userId: string;
  receiptUrl?: string;
}

export async function createReceipt(input: CreateReceiptInput): Promise<Receipt> {
  // Generate a unique invoice ID (e.g., "INV-abc123xyz")
  const invoiceId = `INV-${nanoid(12)}`;

  const receipt = await prisma.receipt.create({
    data: {
      invoiceId,
      tipId: input.tipId,
      userId: input.userId,
      receiptUrl: input.receiptUrl,
      verified: false,
    },
    include: {
      tip: {
        include: {
          creator: true,
        },
      },
    },
  });

  return receipt as any;
}

export async function getReceiptByInvoiceId(invoiceId: string): Promise<Receipt | null> {
  const receipt = await prisma.receipt.findUnique({
    where: { invoiceId },
    include: {
      tip: {
        include: {
          creator: true,
        },
      },
    },
  });

  return receipt as any;
}

export async function getReceiptByTipId(tipId: string): Promise<Receipt | null> {
  const receipt = await prisma.receipt.findUnique({
    where: { tipId },
    include: {
      tip: {
        include: {
          creator: true,
        },
      },
    },
  });

  return receipt as any;
}

export async function markReceiptAsVerified(receiptId: string): Promise<Receipt> {
  const receipt = await prisma.receipt.update({
    where: { id: receiptId },
    data: {
      verified: true,
    },
  });

  return receipt as Receipt;
}
