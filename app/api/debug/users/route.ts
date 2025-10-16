import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// 临时调试 API - 查看所有用户
export async function GET() {
  try {
    const supabase = await createClient();
    
    const { data: users, error } = await supabase
      .from("users")
      .select("id, username, email, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      count: users?.length || 0,
      users: users || [],
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
