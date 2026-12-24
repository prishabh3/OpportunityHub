import { authEnabled } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

/** The signed-in user, or null. Always null when auth is disabled. */
export async function getCurrentUser() {
  if (!authEnabled) return null;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}
