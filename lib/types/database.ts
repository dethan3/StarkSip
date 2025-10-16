// Database types based on Supabase schema

export interface User {
  id: string;
  username: string;
  email: string | null;
  wallet_address: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  social_links: SocialLinks | null;
  tip_settings: TipSettings | null;
  created_at: string;
  updated_at: string;
}

export interface SocialLinks {
  github?: string;
  twitter?: string;
  website?: string;
}

export interface TipSettings {
  preset_amounts: number[];
  supported_tokens: string[];
  min_amount: number;
}

export interface Tip {
  id: string;
  tip_id_onchain: number;
  creator_id: string;
  supporter_address: string | null;
  amount: string;
  token_address: string;
  token_symbol: string | null;
  message: string | null;
  message_hash: string | null;
  tx_hash: string;
  block_number: number | null;
  is_anonymous: boolean;
  refunded: boolean;
  refund_tx_hash: string | null;
  created_at: string;
}

export interface Receipt {
  id: string;
  invoice_id: string;
  tip_id: string;
  receipt_url: string | null;
  verified: boolean;
  created_at: string;
}

// Extended types with relations
export interface TipWithCreator extends Tip {
  creator: User;
}

export interface UserProfile extends User {
  total_tips_received?: number;
  total_amount_received?: string;
  recent_tips?: TipWithCreator[];
}
