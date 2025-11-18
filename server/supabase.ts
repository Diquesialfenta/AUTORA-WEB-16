import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE!;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE) {
  // Do not throw at import-time to avoid crashing dev server; errors will be returned by route handlers
  // eslint-disable-next-line no-console
  console.warn("Supabase env vars missing: SUPABASE_URL and/or SUPABASE_SERVICE_ROLE");
}

export function getServiceClient() {
  return createClient(SUPABASE_URL!, SUPABASE_SERVICE_ROLE!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
