import { createClient } from "@/lib/supabase/server";
import { Tip, TipWithCreator } from "@/lib/types/database";

export async function createTip(params: {
  tip_id_onchain: number;
  creator_id: string;
  supporter_address: string | null;
  amount: string;
  token_address: string;
  token_symbol: string;
  message?: string;
  message_hash?: string;
  tx_hash: string;
  block_number?: number;
  is_anonymous?: boolean;
}): Promise<Tip | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tips")
    .insert({
      tip_id_onchain: params.tip_id_onchain,
      creator_id: params.creator_id,
      supporter_address: params.supporter_address,
      amount: params.amount,
      token_address: params.token_address,
      token_symbol: params.token_symbol,
      message: params.message || null,
      message_hash: params.message_hash || null,
      tx_hash: params.tx_hash,
      block_number: params.block_number || null,
      is_anonymous: params.is_anonymous || false,
      refunded: false,
    })
    .select()
    .single();

  if (error) {
    console.error("Error creating tip:", error);
    return null;
  }

  return data as Tip;
}

export async function getTipById(id: string): Promise<Tip | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tips")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    return null;
  }

  return data as Tip;
}

export async function getTipByTxHash(txHash: string): Promise<Tip | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tips")
    .select("*")
    .eq("tx_hash", txHash)
    .single();

  if (error || !data) {
    return null;
  }

  return data as Tip;
}

export async function getTipsByCreatorId(
  creatorId: string,
  limit = 10
): Promise<Tip[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tips")
    .select("*")
    .eq("creator_id", creatorId)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error || !data) {
    return [];
  }

  return data as Tip[];
}

export async function getTipsWithCreator(
  creatorId: string,
  limit = 10
): Promise<TipWithCreator[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tips")
    .select(`
      *,
      creator:users(*)
    `)
    .eq("creator_id", creatorId)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error || !data) {
    return [];
  }

  return data as TipWithCreator[];
}

export async function getCreatorStats(creatorId: string): Promise<{
  total_tips: number;
  total_amount: string;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tips")
    .select("amount")
    .eq("creator_id", creatorId)
    .eq("refunded", false);

  if (error || !data) {
    return { total_tips: 0, total_amount: "0" };
  }

  const totalAmount = data.reduce((sum, tip) => {
    return sum + BigInt(tip.amount);
  }, BigInt(0));

  return {
    total_tips: data.length,
    total_amount: totalAmount.toString(),
  };
}
