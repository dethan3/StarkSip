// User types
export interface User {
  id: string;
  username: string;
  email: string;
  walletAddress: string;
  displayName?: string;
  bio?: string;
  avatarUrl?: string;
  socialLinks?: SocialLinks;
  tipSettings?: TipSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface SocialLinks {
  github?: string;
  twitter?: string;
  website?: string;
}

export interface TipSettings {
  presetAmounts: number[]; // [5, 10, 20]
  supportedTokens: TokenSymbol[];
  minAmount: number;
  allowMessages: boolean;
}

// Token types
export type TokenSymbol = "USDC" | "ETH" | "STRK";

export interface TokenInfo {
  symbol: TokenSymbol;
  name: string;
  address: string;
  decimals: number;
  icon: string;
}

// Tip types
export interface Tip {
  id: string;
  tipIdOnchain: bigint;
  creatorId: string;
  supporterAddress: string;
  amount: string;
  tokenAddress: string;
  tokenSymbol: TokenSymbol;
  message?: string;
  messageHash: string;
  txHash: string;
  blockNumber?: bigint;
  isAnonymous: boolean;
  refunded: boolean;
  refundTxHash?: string;
  createdAt: Date;
}

// Receipt types
export interface Receipt {
  id: string;
  invoiceId: string;
  tipId: string;
  receiptUrl?: string;
  verified: boolean;
  createdAt: Date;
  tip?: Tip;
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Chipi SDK types
export interface ChipiWallet {
  publicKey: string;
  encryptedPrivateKey: string;
}

export interface TransferParams {
  encryptKey: string;
  wallet: ChipiWallet;
  amount: string;
  token: TokenSymbol;
  recipient: string;
}
