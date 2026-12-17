import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || "https://lwlxcidjpothknmqyxml.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_OM9Oe5ojH85YOoqAVd7IEQ_EYypRTci";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false
  }
});

/**
 * Records a verified Visitor Passport entry into `public.passport_visitors`.
 * Uses `return=minimal` because RLS intentionally allows anonymous INSERT only
 * (blocking public SELECT of visitor emails).
 */
export async function recordPassportVisit({ name, email, role }) {
  const { error } = await supabase.from("passport_visitors").insert([
    {
      visitor_name: name,
      visitor_email: email,
      visitor_role: role,
      user_agent:
        typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 220) : null,
      page_path: typeof window !== "undefined" ? window.location.pathname : "/"
    }
  ]);

  if (error) {
    throw error;
  }
}
