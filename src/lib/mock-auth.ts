/**
 * Mock Authentication for Development
 * 用于在没有 Clerk 的情况下测试应用
 */

export const MOCK_USER = {
  id: "mock_user_123",
  clerkId: "clerk_mock_123",
  username: "testuser",
  email: "test@example.com",
  walletAddress: "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
  displayName: "Test User",
  bio: "This is a test user for development",
  avatarUrl: null,
  socialLinks: {
    github: "https://github.com/testuser",
    twitter: "https://twitter.com/testuser",
    website: "https://example.com"
  },
  tipSettings: {
    presetAmounts: [5, 10, 20, 50],
    supportedTokens: ["USDC", "ETH", "STRK"],
    minAmount: 1,
    allowMessages: true
  },
  createdAt: new Date(),
  updatedAt: new Date()
};

export const useMockAuth = () => {
  return {
    user: MOCK_USER,
    isLoaded: true,
    isSignedIn: true,
  };
};
