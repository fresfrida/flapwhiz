import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/** Why scores are unavailable, or null when the client is configured. */
export const supabaseUnavailableReason: string | null =
  !url || !anonKey ? 'Scores are offline: VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are not set.' : null

/** The one Supabase client, or null when env vars are missing. Only src/data/ may import this. */
export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey, { auth: { persistSession: true, autoRefreshToken: true } }) : null
