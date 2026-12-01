import Link from 'next/link';
import type { Locale } from '@/lib/config';
import { LANDING } from '@/lib/landing';
import { t } from '@/lib/i18n';
import { createClient } from '@/lib/supabase/server';

type PlanRow = {
  code: string;
  name_fr: string;
  name_en: string;
  kind: 'trial' | 'subscription' | 'pack';
  price_usd: number;
  credits: number;
  includes_ea: boolean;
};

// Prix lus en base (table `plans`, lecture publique par RLS). Jamais codés en dur.
// Si la base est indisponible, la section disparaît plutôt que d'afficher des prix inexacts.
async function loadPlans(): Promise<PlanRow[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('plans')
      .select('code,name_fr,name_en,kind,price_usd,credits,includes_ea')
      .eq('active', true)
      .order('price_usd');
    if (error) return [];
    return (data ?? []) as PlanRow[];
  } catch {
    return [];
  }
}

export default async function PlansSection({ locale }: { locale: Locale }) {
  const plans = await loadPlans();
  if (plans.length === 0) return null;

  const m = t(locale);
  const c = LANDING[locale];

  return (
    <section className="section" id="tarifs">
      <h2>{c.plansTitle}</h2>
      <p className="muted" style={{ marginTop: 0 }}>
        {c.plansText}
      </p>
      <div className="grid">
        {plans.map((p) => (
          <div className="card plan-card" key={p.code}>
            <h3>{locale === 'fr' ? p.name_fr : p.name_en}</h3>
            <div className="plan-price">
              {p.price_usd === 0 ? m('free') : `${p.price_usd} $`}
              {p.kind === 'subscription' && (
                <span className="muted" style={{ fontSize: '0.9rem' }}>
                  {' '}
                  {m('perMonth')}
                </span>
              )}
            </div>
            <ul className="plan-list">
              <li>
                {p.credits} {m('credits')}
              </li>
              <li>{p.includes_ea ? m('eaIncluded') : m('eaNotIncluded')}</li>
            </ul>
            {p.kind === 'trial' ? (
              <Link href="/signup" className="btn btn-block">
                {LANDING[locale].hero.ctaPrimary}
              </Link>
            ) : (
              <button className="btn btn-block" disabled>
                {m('subscribeSoon')}
              </button>
            )}
          </div>
        ))}
      </div>
      <p className="muted" style={{ fontSize: '0.88rem' }}>
        {m('priceProvisional')}{' '}
        <Link href="/pricing">{locale === 'fr' ? 'Détails et coût par action' : 'Details and cost per action'}</Link>
      </p>
    </section>
  );
}
