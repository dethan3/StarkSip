import { TokenInfo, TokenSymbol } from "@/types";

// Token configurations for Starknet Sepolia
export const TOKENS: Record<TokenSymbol, TokenInfo> = {
  USDC: {
    symbol: "USDC",
    name: "USD Coin",
    address: process.env.NEXT_PUBLIC_USDC_ADDRESS || "0x053c91253bc9682c04929ca02ed00b3e423f6710d2ee7e0d5ebb06f3ecf368a8",
    decimals: 6,
    icon: "💵",
  },
  ETH: {
    symbol: "ETH",
    name: "Ethereum",
    address: process.env.NEXT_PUBLIC_ETH_ADDRESS || "0x049d36570d4e46f48e99674bd3fcc84644ddd6b96f7c741b1562b82f9e004dc7",
    decimals: 18,
    icon: "Ξ",
  },
  STRK: {
    symbol: "STRK",
    name: "Starknet Token",
    address: process.env.NEXT_PUBLIC_STRK_ADDRESS || "0x04718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d",
    decimals: 18,
    icon: "⚡",
  },
};

// Default tip settings
export const DEFAULT_TIP_SETTINGS = {
  presetAmounts: [5, 10, 20],
  supportedTokens: ["USDC", "ETH", "STRK"] as TokenSymbol[],
  minAmount: 1,
  allowMessages: true,
};

// Network configuration
export const NETWORK = process.env.NEXT_PUBLIC_NETWORK || "sepolia";
export const RPC_URL = process.env.NEXT_PUBLIC_RPC_URL || "";
export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_STARKSIP_CONTRACT_ADDRESS || "";

// Block explorer
export const BLOCK_EXPLORER_URL =
  NETWORK === "mainnet"
    ? "https://starkscan.co"
    : "https://sepolia.starkscan.co";

export function getBlockExplorerUrl(type: "tx" | "address", value: string): string {
  return `${BLOCK_EXPLORER_URL}/${type}/${value}`;
}

// App configuration
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

// Limits
export const MAX_MESSAGE_LENGTH = 280;
export const MAX_BIO_LENGTH = 280;
export const MAX_USERNAME_LENGTH = 50;
export const MIN_USERNAME_LENGTH = 3;

// Regex patterns
export const USERNAME_REGEX = /^[a-zA-Z0-9_-]+$/;
export const STARKNET_ADDRESS_REGEX = /^0x[0-9a-fA-F]{1,64}$/;
