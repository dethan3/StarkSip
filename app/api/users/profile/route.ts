import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createUserProfile, updateUserProfile, getUserById } from "@/lib/database/users";

export async function GET() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profile = await getUserById(user.id);

  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  return NextResponse.json(profile);
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    console.log("[API] POST /api/users/profile - User ID:", user?.id);

    if (authError || !user) {
      console.error("[API] Auth error:", authError);
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { username, wallet_address, display_name, bio, avatar_url, social_links } = body;

    console.log("[API] Creating profile with data:", { 
      username, 
      wallet_address: wallet_address?.slice(0, 10) + "...",
      user_id: user.id,
      email: user.email
    });

    if (!username || !wallet_address) {
      console.error("[API] Missing required fields:", { username: !!username, wallet_address: !!wallet_address });
      return NextResponse.json(
        { error: "Username and wallet_address are required" },
        { status: 400 }
      );
    }

    const profile = await createUserProfile({
      id: user.id,
      username,
      email: user.email || "",
      wallet_address,
      display_name,
      bio,
      avatar_url,
      social_links,
    });

    if (!profile) {
      console.error("[API] Profile creation failed - returned null");
      return NextResponse.json(
        { error: "Failed to create profile" },
        { status: 500 }
      );
    }

    console.log("[API] Profile created successfully:", profile.id);
    return NextResponse.json(profile);
  } catch (error) {
    console.error("[API] Unexpected error in POST /api/users/profile:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  
  const profile = await updateUserProfile(user.id, body);

  if (!profile) {
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }

  return NextResponse.json(profile);
}
