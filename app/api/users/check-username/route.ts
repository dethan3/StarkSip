import { NextResponse } from "next/server";
import { checkUsernameAvailable } from "@/lib/database/users";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username");

  if (!username) {
    return NextResponse.json(
      { error: "Username is required" },
      { status: 400 }
    );
  }

  // Validate username format
  const usernameRegex = /^[a-zA-Z0-9_-]{3,50}$/;
  if (!usernameRegex.test(username)) {
    return NextResponse.json(
      { 
        available: false, 
        error: "Username must be 3-50 characters and contain only letters, numbers, underscores, or hyphens" 
      },
      { status: 400 }
    );
  }

  const available = await checkUsernameAvailable(username);

  return NextResponse.json({ available });
}
