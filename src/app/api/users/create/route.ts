import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { createUser, getUserByClerkId } from "@/lib/db/users";

export async function POST(req: NextRequest) {
  try {
    const { userId: clerkId } = await auth();

    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check if user already exists
    const existingUser = await getUserByClerkId(clerkId);
    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }

    const { username, displayName, walletAddress } = await req.json();

    if (!username || !walletAddress) {
      return NextResponse.json(
        { error: "Username and wallet address are required" },
        { status: 400 }
      );
    }

    // Get user email from Clerk
    const { clerkClient } = await import("@clerk/nextjs/server");
    const clerkUser = await clerkClient.users.getUser(clerkId);
    const email = clerkUser.emailAddresses[0]?.emailAddress;

    if (!email) {
      return NextResponse.json(
        { error: "No email found for user" },
        { status: 400 }
      );
    }

    const user = await createUser({
      clerkId,
      username,
      email,
      walletAddress,
      displayName: displayName || username,
      avatarUrl: clerkUser.imageUrl,
    });

    return NextResponse.json({ success: true, data: user });
  } catch (error: any) {
    console.error("Error creating user:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
