import Link from 'next/link';
import type { Locale } from '@/lib/config';
import { LANDING } from '@/lib/landing';
import LeadForm from './LeadForm';

// Sections serveur de la landing page. Le texte vient de src/lib/landing.ts.

export function Hero({ locale }: { locale: Locale }) {
  const c = LANDING[locale].hero;
  return (
    <section className="hero">
      <h1>{c.title}</h1>
      <p>{c.text}</p>
      <div className="hero-actions">
        <Link href="/signup" className="btn">
          {c.ctaPrimary}
        </Link>
        <Link href="/pricing" className="btn btn-ghost">
          {c.ctaSecondary}
        </Link>
      </div>
      <ul className="trust-list">
        {c.trust.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export function Features({ locale }: { locale: Locale }) {
  const c = LANDING[locale];
  return (
    <section className="section" id="fonctionnalites">
      <h2>{c.featuresTitle}</h2>
      <div className="grid">
        {c.features.map((f) => (
          <article className="card" key={f.title}>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Steps({ locale }: { locale: Locale }) {
  const c = LANDING[locale];
  return (
    <section className="section" id="comment-ca-marche">
      <h2>{c.stepsTitle}</h2>
      <div className="grid">
        {c.steps.map((s) => (
          <article className="card step" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Faq({ locale }: { locale: Locale }) {
  const c = LANDING[locale];
  return (
    <section className="section" id="faq">
      <h2>{c.faqTitle}</h2>
      <div className="faq">
        {c.faq.map((item) => (
          <details key={item.question} className="card faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function LeadSection({ locale }: { locale: Locale }) {
  const c = LANDING[locale].lead;
  return (
    <section className="section" id="newsletter">
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{c.title}</h2>
        <p className="muted" style={{ marginTop: 0 }}>
          {c.text}
        </p>
        <LeadForm locale={locale} source="landing" copy={c} />
      </div>
    </section>
  );
}

export function FinalCta({ locale }: { locale: Locale }) {
  const c = LANDING[locale].finalCta;
  return (
    <section className="section final-cta">
      <h2>{c.title}</h2>
      <p className="muted">{c.text}</p>
      <Link href="/signup" className="btn">
        {c.cta}
      </Link>
    </section>
  );
}
