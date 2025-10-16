import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getUserById } from "@/lib/database/users";

export default async function ProtectedPage() {
  const supabase = await createClient();

  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) {
    redirect("/auth/login");
  }

  // Check if user has a profile
  const profile = await getUserById(user.id);
  
  if (!profile) {
    // No profile, redirect to setup
    redirect("/profile/setup");
  }

  // Has profile, redirect to dashboard
  redirect("/dashboard");
}
