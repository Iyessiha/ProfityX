import { createClient } from '@supabase/supabase-js';
import { LOCALES, type Locale } from './config';

// Capture de contacts depuis la landing page.
// Le navigateur n'écrit jamais directement en base : tout passe par la route /api/landing/lead,
// qui appelle la fonction SQL public.submit_landing_lead (migration 0002).

export const LEAD_SOURCES = ['landing', 'landing_final'] as const;
export type LeadSource = (typeof LEAD_SOURCES)[number];

export type LeadErrorCode = 'invalid_email' | 'consent' | 'invalid_payload' | 'generic';

export type LeadInput = {
  email: string;
  locale: Locale;
  source: LeadSource;
};

export type LeadParseResult =
  | { ok: true; value: LeadInput }
  | { ok: false; code: LeadErrorCode };

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const MAX_EMAIL_LENGTH = 254;

// Valide et normalise le corps de la requête. Ne lève jamais d'exception.
export function parseLeadInput(body: unknown): LeadParseResult {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return { ok: false, code: 'invalid_payload' };
  }
  const raw = body as Record<string, unknown>;

  if (raw.consent !== true) {
    return { ok: false, code: 'consent' };
  }

  const email = typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : '';
  if (email.length < 5 || email.length > MAX_EMAIL_LENGTH || !EMAIL_RE.test(email)) {
    return { ok: false, code: 'invalid_email' };
  }

  const locale = (LOCALES as readonly string[]).includes(raw.locale as string)
    ? (raw.locale as Locale)
    : 'fr';

  const source = (LEAD_SOURCES as readonly string[]).includes(raw.source as string)
    ? (raw.source as LeadSource)
    : 'landing';

  return { ok: true, value: { email, locale, source } };
}

// Client Supabase sans session ni cookies : l'appel est anonyme, la fonction SQL fait le contrôle.
function anonClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error('Supabase non configuré (NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY).');
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

export async function submitLead(input: LeadInput): Promise<{ ok: true } | { ok: false; code: LeadErrorCode }> {
  const { error } = await anonClient().rpc('submit_landing_lead', {
    p_email: input.email,
    p_locale: input.locale,
    p_source: input.source,
  });

  if (error) {
    if (error.message.includes('invalid_email')) {
      return { ok: false, code: 'invalid_email' };
    }
    console.error('[landing] submit_landing_lead failed:', error.message);
    return { ok: false, code: 'generic' };
  }
  return { ok: true };
}

// Limitation connue : compteur en mémoire, par instance. Il freine les rafales simples,
// sans remplacer une vraie protection (WAF / rate limit de la plateforme d'hébergement).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  // Nettoyage léger pour éviter une croissance indéfinie de la map.
  if (hits.size > 10_000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
}
