export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "";
  const publishableKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    "";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";

  return {
    url,
    publishableKey,
    serviceRoleKey,
    isConfigured: Boolean(url && (publishableKey || serviceRoleKey)),
  };
}

export function getJudge0Env() {
  const url = process.env.JUDGE0_API_URL?.trim() || "";
  const apiKey = process.env.JUDGE0_API_KEY?.trim() || "";
  const apiHost = process.env.JUDGE0_API_HOST?.trim() || "";
  const languageId = Number(process.env.JUDGE0_C_LANGUAGE_ID || "50");

  return {
    url: url.replace(/\/$/, ""),
    apiKey,
    apiHost,
    languageId: Number.isFinite(languageId) ? languageId : 50,
    isConfigured: Boolean(url),
  };
}
