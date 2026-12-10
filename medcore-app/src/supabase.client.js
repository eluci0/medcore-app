import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://YOUR_PROJECT_REF.supabase.co";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export async function getActiveSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) {
    throw new Error(`Error reading session: ${error.message}`);
  }
  return data.session ?? null;
}

export async function getCurrentUserProfile() {
  const session = await getActiveSession();
  if (!session?.user) {
    return null;
  }

  const { data, error } = await supabase
    .from("profiles")
    .select(
      "id, email, full_name, role, avatar_url, days_remaining, access_expires_at, is_active"
    )
    .eq("id", session.user.id)
    .single();

  if (error) {
    throw new Error(`Error loading profile: ${error.message}`);
  }

  return data;
}