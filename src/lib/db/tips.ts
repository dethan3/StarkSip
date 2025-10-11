import prisma from "@/lib/prisma";
import { Tip } from "@/types";

export interface CreateTipInput {
  tipIdOnchain: bigint;
  creatorId: string;
  supporterAddress: string;
  amount: string;
  tokenAddress: string;
  tokenSymbol: string;
  message?: string;
  messageHash: string;
  txHash: string;
  blockNumber?: bigint;
  isAnonymous?: boolean;
}

export async function createTip(input: CreateTipInput): Promise<Tip> {
  const tip = await prisma.tip.create({
    data: {
      tipIdOnchain: input.tipIdOnchain,
      creatorId: input.creatorId,
      supporterAddress: input.supporterAddress,
      amount: input.amount,
      tokenAddress: input.tokenAddress,
      tokenSymbol: input.tokenSymbol,
      message: input.message,
      messageHash: input.messageHash,
      txHash: input.txHash,
      blockNumber: input.blockNumber,
      isAnonymous: input.isAnonymous ?? false,
    },
  });

  return tip as Tip;
}

export async function getTipByTxHash(txHash: string): Promise<Tip | null> {
  const tip = await prisma.tip.findUnique({
    where: { txHash },
    include: {
      creator: true,
      receipt: true,
    },
  });

  return tip as any;
}

export async function getTipById(id: string): Promise<Tip | null> {
  const tip = await prisma.tip.findUnique({
    where: { id },
    include: {
      creator: true,
      receipt: true,
    },
  });

  return tip as any;
}

export async function getTipsByCreator(
  creatorId: string,
  options?: {
    limit?: number;
    offset?: number;
    includeRefunded?: boolean;
  }
) {
  const tips = await prisma.tip.findMany({
    where: {
      creatorId,
      refunded: options?.includeRefunded ? undefined : false,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: options?.limit,
    skip: options?.offset,
    include: {
      receipt: true,
    },
  });

  return tips as Tip[];
}

export async function markTipAsRefunded(
  tipId: string,
  refundTxHash: string
): Promise<Tip> {
  const tip = await prisma.tip.update({
    where: { id: tipId },
    data: {
      refunded: true,
      refundTxHash,
    },
  });

  return tip as Tip;
}
