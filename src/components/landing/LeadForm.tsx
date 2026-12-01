'use client';

import { useState, type FormEvent } from 'react';
import type { Locale } from '@/lib/config';
import type { LandingContent } from '@/lib/landing';

type Props = {
  locale: Locale;
  source: 'landing' | 'landing_final';
  copy: LandingContent['lead'];
};

type Status =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'ok' }
  | { kind: 'error'; message: string };

export default function LeadForm({ locale, source, copy }: Props) {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus({ kind: 'loading' });
    try {
      const res = await fetch('/api/landing/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: String(data.get('email') ?? ''),
          consent: data.get('consent') === 'on',
          website: String(data.get('website') ?? ''),
          locale,
          source,
        }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: keyof LandingContent['lead']['errors'] } | null;

      if (res.ok && json?.ok) {
        form.reset();
        setStatus({ kind: 'ok' });
        return;
      }
      const code = json?.error;
      const message = code && code in copy.errors ? copy.errors[code] : copy.errors.generic;
      setStatus({ kind: 'error', message });
    } catch {
      setStatus({ kind: 'error', message: copy.errors.generic });
    }
  }

  const busy = status.kind === 'loading';

  return (
    <form onSubmit={onSubmit} className="lead-form">
      {status.kind === 'ok' && <p className="alert alert-ok">{copy.success}</p>}
      {status.kind === 'error' && (
        <p className="alert alert-error" role="alert">
          {status.message}
        </p>
      )}

      <div className="lead-row">
        <div className="field" style={{ flex: 1 }}>
          <label htmlFor={`lead-email-${source}`}>{copy.emailLabel}</label>
          <input
            id={`lead-email-${source}`}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            disabled={busy}
          />
        </div>
        <button type="submit" className="btn" disabled={busy}>
          {copy.submit}
        </button>
      </div>

      <label className="check">
        <input type="checkbox" name="consent" required disabled={busy} />
        <span>{copy.consent}</span>
      </label>

      {/* Champ piège pour les robots : invisible pour les humains, exclu de la navigation clavier. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor={`lead-website-${source}`}>Website</label>
        <input id={`lead-website-${source}`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
    </form>
  );
}
