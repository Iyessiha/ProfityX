import { NextResponse, type NextRequest } from 'next/server';
import { isRateLimited, parseLeadInput, submitLead, type LeadErrorCode } from '@/lib/leads';

// POST /api/landing/lead — inscription à la lettre d'information depuis la landing page.
// Corps JSON : { email, consent: true, locale?, source?, website? (champ piège, doit rester vide) }

const MAX_BODY_BYTES = 2_048;

const STATUS: Record<LeadErrorCode, number> = {
  invalid_email: 400,
  consent: 400,
  invalid_payload: 400,
  generic: 500,
};

function fail(code: LeadErrorCode) {
  return NextResponse.json({ ok: false, error: code }, { status: STATUS[code] });
}

function clientKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  return forwarded?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
}

export async function POST(request: NextRequest) {
  // Protection CSRF basique : une requête navigateur cross-site ne peut pas écrire chez nous.
  const origin = request.headers.get('origin');
  if (origin) {
    let originHost: string | null = null;
    try {
      originHost = new URL(origin).host;
    } catch {
      originHost = null;
    }
    if (originHost !== request.headers.get('host')) {
      return NextResponse.json({ ok: false, error: 'forbidden' }, { status: 403 });
    }
  }

  if (isRateLimited(clientKey(request))) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: 'payload_too_large' }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail('invalid_payload');
  }

  // Champ piège : un robot le remplit, un humain non. On répond comme si tout était bon.
  if (typeof body === 'object' && body !== null && 'website' in body && (body as { website?: unknown }).website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = parseLeadInput(body);
  if (!parsed.ok) {
    return fail(parsed.code);
  }

  const result = await submitLead(parsed.value);
  if (!result.ok) {
    return fail(result.code);
  }

  // Même réponse pour une nouvelle adresse et un doublon : pas d'énumération d'e-mails.
  return NextResponse.json({ ok: true });
}

// Toute autre méthode HTTP est refusée.
export function GET() {
  return NextResponse.json({ ok: false, error: 'method_not_allowed' }, { status: 405 });
}
