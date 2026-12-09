import { createClient } from "@supabase/supabase-js";
import { authConfig } from "@/lib/supabase/config";

export function registrationDatabase() {
  const config = authConfig();
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return config && secret ? createClient(config.url, secret, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  }) : null;
}

export type RegistrationRow = {
  id: string;
  reference: string;
  event_slug: string;
  user_id: string | null;
  captain: string;
  email: string;
  team_size: number;
  team_name: string;
  created_at: string;
};
