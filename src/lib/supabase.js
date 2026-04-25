// Supabase istemci yardımcıları — @supabase/ssr kullanır

import { createBrowserClient } from "@supabase/ssr";

// Tarayıcı tarafında kullanılan istemci
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );
}
