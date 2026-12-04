import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseEnv } from "./config";

let cachedClient: SupabaseClient | null = null;

/**
 * Server-side Supabase client for personal study data persistence.
 * Prefers SUPABASE_SERVICE_ROLE_KEY when set, falling back to the
 * publishable/anon key for simplified single-user setups.
 */
export function getServerSupabase(): SupabaseClient | null {
  if (cachedClient) return cachedClient;

  const { url, publishableKey, serviceRoleKey } = getSupabaseEnv();
  const key = serviceRoleKey || publishableKey;
  if (!url || !key) return null;

  cachedClient = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return cachedClient;
}

export function isAuthorizedPersonalRequest(request: Request): boolean {
  const lockKey = process.env.PERSONAL_ACCESS_KEY?.trim();
  if (!lockKey) return true;
  const headerKey = request.headers.get("x-personal-access-key")?.trim();
  return headerKey === lockKey;
}
