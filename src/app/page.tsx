import { AffiliateNotice, RiskNotice } from '@/components/Footer';
import PlansSection from '@/components/landing/PlansSection';
import { Faq, Features, FinalCta, Hero, LeadSection, Steps } from '@/components/landing/sections';
import { getLocale } from '@/lib/locale';

// Landing page : tout le contenu textuel vient de src/lib/landing.ts, les prix de la base.
export default async function HomePage() {
  const locale = await getLocale();

  return (
    <>
      <Hero locale={locale} />
      <Features locale={locale} />
      <Steps locale={locale} />
      <PlansSection locale={locale} />
      <Faq locale={locale} />
      <LeadSection locale={locale} />
      <FinalCta locale={locale} />
      <RiskNotice locale={locale} />
      <AffiliateNotice locale={locale} />
    </>
  );
}
