/**
 * Authentication Helper Functions
 */
import { createClient as createServerClient } from "@/lib/supabase/server";
import { createClient as createBrowserClient } from "@/lib/supabase/client";
import { getUserBySupabaseId } from "@/lib/db/users";
import { User } from "@/types";

/**
 * Get current authenticated user (Server Component)
 */
export async function getCurrentUser(): Promise<User | null> {
  const supabase = await createServerClient();
  
  const { data: { user: supabaseUser }, error } = await supabase.auth.getUser();
  
  if (error || !supabaseUser) {
    return null;
  }

  const user = await getUserBySupabaseId(supabaseUser.id);
  return user;
}

/**
 * Get current Supabase user session (Server Component)
 */
export async function getSession() {
  const supabase = await createServerClient();
  return await supabase.auth.getSession();
}

/**
 * Check if user is authenticated (Server Component)
 */
export async function isAuthenticated(): Promise<boolean> {
  const user = await getCurrentUser();
  return !!user;
}
