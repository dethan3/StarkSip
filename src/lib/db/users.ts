import prisma from "@/lib/prisma";
import { User, SocialLinks, TipSettings } from "@/types";
import { DEFAULT_TIP_SETTINGS } from "@/lib/constants";

export interface CreateUserInput {
  supabaseId: string;
  username: string;
  email: string;
  walletAddress: string;
  displayName?: string;
  avatarUrl?: string | null;
}

export async function createUser(input: CreateUserInput): Promise<User> {
  const user = await prisma.user.create({
    data: {
      supabaseId: input.supabaseId,
      username: input.username,
      email: input.email,
      walletAddress: input.walletAddress,
      displayName: input.displayName,
      avatarUrl: input.avatarUrl,
      tipSettings: DEFAULT_TIP_SETTINGS as any,
    },
  });

  return user as User;
}

export async function getUserByUsername(username: string): Promise<User | null> {
  const user = await prisma.user.findUnique({
    where: { username },
  });

  return user as User | null;
}

export async function getUserBySupabaseId(supabaseId: string): Promise<User | null> {
  const user = await prisma.user.findUnique({
    where: { supabaseId },
  });

  return user as User | null;
}

export async function getUserById(id: string): Promise<User | null> {
  const user = await prisma.user.findUnique({
    where: { id },
  });

  return user as User | null;
}

export async function isUsernameAvailable(username: string): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: { username },
  });

  return !user;
}

export interface UpdateUserInput {
  displayName?: string;
  bio?: string;
  avatarUrl?: string;
  socialLinks?: SocialLinks;
  tipSettings?: TipSettings;
}

export async function updateUser(
  userId: string,
  input: UpdateUserInput
): Promise<User> {
  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      displayName: input.displayName,
      bio: input.bio,
      avatarUrl: input.avatarUrl,
      socialLinks: input.socialLinks as any,
      tipSettings: input.tipSettings as any,
    },
  });

  return user as User;
}

export async function getUserStats(userId: string) {
  const [totalTips, totalSupporters, tipsByToken] = await Promise.all([
    // Total tips count
    prisma.tip.count({
      where: {
        creatorId: userId,
        refunded: false,
      },
    }),

    // Unique supporters count
    prisma.tip.findMany({
      where: {
        creatorId: userId,
        refunded: false,
      },
      select: {
        supporterAddress: true,
      },
      distinct: ["supporterAddress"],
    }),

    // Tips grouped by token
    prisma.tip.groupBy({
      by: ["tokenSymbol"],
      where: {
        creatorId: userId,
        refunded: false,
      },
      _sum: {
        amount: true,
      },
      _count: true,
    }),
  ]);

  return {
    totalTips,
    totalSupporters: totalSupporters.length,
    tipsByToken: tipsByToken.map((t) => ({
      token: t.tokenSymbol,
      count: t._count,
      // Note: amount is stored as string, need to handle BigInt conversion
    })),
  };
}
