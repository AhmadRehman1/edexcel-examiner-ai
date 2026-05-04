import { createServerClient } from '@supabase/ssr';
import type { CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';

type CookieToSet = { name: string; value: string; options: CookieOptions };

function cookieHandlers() {
  return {
    async getAll() {
      const store = await cookies();
      return store.getAll();
    },
    async setAll(cookiesToSet: CookieToSet[]) {
      try {
        const store = await cookies();
        cookiesToSet.forEach(({ name, value, options }) => store.set(name, value, options));
      } catch {}
    },
  };
}

export async function createClient() {
  const c = cookieHandlers();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: c },
  );
}

export async function createServiceClient() {
  const c = cookieHandlers();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: c },
  );
}

export async function getCurrentUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}
