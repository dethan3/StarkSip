import { createClient } from "@/lib/supabase/server";
import { User, SocialLinks, TipSettings } from "@/lib/types/database";

export async function getUserByUsername(username: string): Promise<User | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("username", username)
    .single();

  if (error || !data) {
    return null;
  }

  return data as User;
}

export async function getUserById(id: string): Promise<User | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    return null;
  }

  return data as User;
}

export async function checkUsernameAvailable(username: string): Promise<boolean> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("users")
    .select("id")
    .eq("username", username)
    .single();

  return !data;
}

export async function createUserProfile(params: {
  id: string;
  username: string;
  email: string;
  wallet_address: string;
  display_name?: string;
  bio?: string;
  avatar_url?: string;
  social_links?: SocialLinks;
  tip_settings?: TipSettings;
}): Promise<User | null> {
  const supabase = await createClient();
  
  // const defaultTipSettings: TipSettings = {
  //   preset_amounts: [5, 10, 20],
  //   supported_tokens: ["STRK"],
  //   min_amount: 1,
  // };

  // 只插入基本字段，避免列不存在的错误
  const insertData: any = {
    id: params.id,
    username: params.username,
    email: params.email,
    wallet_address: params.wallet_address,
  };

  console.log("[DB] Inserting user profile:", {
    id: insertData.id,
    username: insertData.username,
    email: insertData.email,
    wallet_address: insertData.wallet_address?.slice(0, 10) + "...",
  });

  const { data, error } = await supabase
    .from("users")
    .insert(insertData)
    .select()
    .single();

  if (error) {
    console.error("[DB] Error creating user profile:", {
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
    });
    return null;
  }

  console.log("[DB] User profile created successfully:", data?.id);
  return data as User;
}

export async function updateUserProfile(
  userId: string,
  updates: Partial<Omit<User, "id" | "created_at">>
): Promise<User | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("users")
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId)
    .select()
    .single();

  if (error) {
    console.error("Error updating user profile:", error);
    return null;
  }

  return data as User;
}
