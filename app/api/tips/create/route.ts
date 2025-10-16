import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createTip } from "@/lib/database/tips";
import { getUserById } from "@/lib/database/users";

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const {
      creator_id,
      amount,
      token_address,
      token_symbol,
      message,
      is_anonymous,
      tx_hash,
      tip_id_onchain,
    } = body;

    // Validate required fields
    if (!creator_id || !amount || !token_address || !token_symbol || !tx_hash || !tip_id_onchain) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Get supporter's profile to get wallet address
    const supporter = await getUserById(user.id);
    const supporter_address = is_anonymous ? null : (supporter?.wallet_address || null);

    // Create tip record
    const tip = await createTip({
      tip_id_onchain,
      creator_id,
      supporter_address,
      amount,
      token_address,
      token_symbol,
      message,
      tx_hash,
      is_anonymous,
    });

    if (!tip) {
      return NextResponse.json(
        { error: "Failed to create tip" },
        { status: 500 }
      );
    }

    return NextResponse.json(tip);
  } catch (error: any) {
    console.error("Error creating tip:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
