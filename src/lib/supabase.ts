import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';

// Supabase client initialized from Vite env vars.
// Fill values in your local `.env` (copy from .env.example).
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim();
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL as string, SUPABASE_ANON_KEY as string)
  : null;

// Helper to build a public URL for objects in a public bucket.
// Format: `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${path}`
export function getPublicUrl(path?: string | null) {
  if (!path) return null;
  const bucket = (import.meta.env.VITE_SUPABASE_BUCKET_NAME as string) || '';
  const base = (import.meta.env.VITE_SUPABASE_URL as string) || '';
  if (!bucket || !base) return null;

  const encodedBucket = encodeURIComponent(bucket.trim());
  const encodedPath = path
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');

  return `${base.replace(/\/$/, '')}/storage/v1/object/public/${encodedBucket}/${encodedPath}`;
}

export default supabase;
