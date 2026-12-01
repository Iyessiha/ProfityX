import type { Locale } from './config';

// Contenu de la landing page (FR / EN). Le type impose les mêmes clés dans les deux langues.
// Les prix ne sont pas ici : ils viennent de la table `plans` (Supabase).

export type LandingContent = {
  hero: {
    title: string;
    text: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trust: string[];
  };
  featuresTitle: string;
  features: { title: string; text: string }[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  plansTitle: string;
  plansText: string;
  faqTitle: string;
  faq: { question: string; answer: string }[];
  lead: {
    title: string;
    text: string;
    emailLabel: string;
    consent: string;
    submit: string;
    success: string;
    errors: Record<'invalid_email' | 'consent' | 'rate_limited' | 'generic', string>;
  };
  finalCta: {
    title: string;
    text: string;
    cta: string;
  };
};

export const LANDING: Record<Locale, LandingContent> = {
  fr: {
    hero: {
      title: "Analyse de trading assistée par IA, pensée pour l'Afrique de l'Ouest et le Kenya",
      text: "Analysez vos graphiques à partir d'une capture, suivez le calendrier économique et recevez des signaux IA commentés. Un système de crédits transparent : vous payez ce que vous utilisez, rien de plus.",
      ctaPrimary: 'Commencer avec 20 crédits offerts',
      ctaSecondary: 'Voir les tarifs',
      trust: [
        'Sans carte bancaire',
        'Crédits débités uniquement à l’usage',
        'Français et anglais',
      ],
    },
    featuresTitle: 'Ce que fait ProfityX',
    features: [
      {
        title: 'Analyse de capture',
        text: "Envoyez une capture de graphique : l'IA décrit la structure, les niveaux clés et les scénarios possibles.",
      },
      {
        title: 'Calendrier économique',
        text: 'Les publications susceptibles de faire bouger les marchés, avec votre fuseau horaire.',
      },
      {
        title: 'Signaux IA',
        text: "Des idées de trade commentées, avec un niveau d'invalidation. Information uniquement, pas un conseil financier.",
      },
      {
        title: 'Exécution via EA MT5',
        text: "Un Expert Advisor que vous installez vous-même, avec contrôle de risque local et arrêt d'urgence. Vos identifiants MT5 ne sont jamais stockés sur nos serveurs.",
      },
    ],
    stepsTitle: 'Comment ça marche',
    steps: [
      {
        title: '1. Créez votre compte',
        text: "Une adresse e-mail et un mot de passe. Vous confirmez votre adresse et vous recevez 20 crédits d'essai.",
      },
      {
        title: '2. Envoyez votre graphique',
        text: "Chaque action coûte un nombre fixe de crédits, affiché avant l'envoi. Le coût est vérifié côté serveur.",
      },
      {
        title: '3. Décidez, vous',
        text: "L'analyse vous aide à structurer votre réflexion. La décision et le risque restent entièrement les vôtres.",
      },
    ],
    plansTitle: 'Tarifs',
    plansText: "Des crédits, pas d'illimité. Vous payez pour ce que vous utilisez.",
    faqTitle: 'Questions fréquentes',
    faq: [
      {
        question: 'Ai-je besoin d’une carte bancaire pour essayer ?',
        answer: "Non. L'essai donne 20 crédits à l'inscription, sans carte bancaire.",
      },
      {
        question: 'Que vaut un crédit ?',
        answer: 'Chaque fonctionnalité a un coût fixe en crédits, visible sur la page tarifs. Vous ne payez que ce que vous utilisez.',
      },
      {
        question: 'ProfityX donne-t-il des conseils financiers ?',
        answer: "Non. Les analyses et signaux sont générés par une IA, fournis à titre informatif et peuvent se tromper. Aucun gain n'est garanti.",
      },
      {
        question: 'Mes identifiants MT5 sont-ils stockés ?',
        answer: "Non. L'Expert Advisor s'exécute dans votre terminal MT5. Vos identifiants ne sont jamais enregistrés sur nos serveurs.",
      },
      {
        question: 'Quels marchés sont couverts ?',
        answer: "ProfityX est conçu pour les traders de la CEDEAO, du Nigeria et du Kenya, en français et en anglais.",
      },
    ],
    lead: {
      title: 'Restez informé',
      text: 'Recevez les nouveautés de ProfityX (nouvelles fonctionnalités, EA MT5, calendrier). Pas de spam, désinscription à tout moment.',
      emailLabel: 'Votre e-mail',
      consent: "J'accepte de recevoir des e-mails de ProfityX et je comprends l'avertissement sur les risques.",
      submit: "S'inscrire",
      success: 'Merci ! Votre inscription est enregistrée.',
      errors: {
        invalid_email: 'Adresse e-mail invalide.',
        consent: 'Veuillez accepter pour continuer.',
        rate_limited: 'Trop de tentatives. Réessayez dans quelques minutes.',
        generic: 'Une erreur est survenue. Réessayez dans quelques instants.',
      },
    },
    finalCta: {
      title: 'Testez ProfityX avec 20 crédits offerts',
      text: 'Sans carte bancaire. Vous voyez le coût de chaque action avant de la lancer.',
      cta: 'Créer mon compte',
    },
  },
  en: {
    hero: {
      title: 'AI-assisted trading analysis, built for West Africa and Kenya',
      text: 'Analyse your charts from a screenshot, follow the economic calendar and receive commented AI signals. A transparent credit system: you pay for what you use, nothing more.',
      ctaPrimary: 'Start with 20 free credits',
      ctaSecondary: 'See pricing',
      trust: ['No card required', 'Credits charged only when used', 'English and French'],
    },
    featuresTitle: 'What ProfityX does',
    features: [
      {
        title: 'Chart screenshot analysis',
        text: 'Send a chart screenshot: the AI describes the structure, key levels and possible scenarios.',
      },
      {
        title: 'Economic calendar',
        text: 'Releases likely to move markets, shown in your time zone.',
      },
      {
        title: 'AI signals',
        text: 'Commented trade ideas with an invalidation level. For information only, not financial advice.',
      },
      {
        title: 'Execution via MT5 EA',
        text: 'An Expert Advisor you install yourself, with local risk control and an emergency stop. Your MT5 credentials are never stored on our servers.',
      },
    ],
    stepsTitle: 'How it works',
    steps: [
      {
        title: '1. Create your account',
        text: 'An email address and a password. Confirm your address and receive 20 trial credits.',
      },
      {
        title: '2. Send your chart',
        text: 'Each action costs a fixed number of credits, shown before you send. The cost is checked on the server.',
      },
      {
        title: '3. Decide for yourself',
        text: 'The analysis helps you structure your thinking. Decisions and risk remain entirely yours.',
      },
    ],
    plansTitle: 'Pricing',
    plansText: 'Credits, not unlimited. You pay for what you use.',
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        question: 'Do I need a card to try it?',
        answer: 'No. The trial gives you 20 credits at sign-up, with no card required.',
      },
      {
        question: 'What is a credit worth?',
        answer: 'Each feature has a fixed credit cost, shown on the pricing page. You only pay for what you use.',
      },
      {
        question: 'Does ProfityX give financial advice?',
        answer: 'No. Analyses and signals are generated by AI, provided for information only, and can be wrong. No profit is guaranteed.',
      },
      {
        question: 'Are my MT5 credentials stored?',
        answer: 'No. The Expert Advisor runs inside your own MT5 terminal. Your credentials are never saved on our servers.',
      },
      {
        question: 'Which markets are covered?',
        answer: 'ProfityX is designed for traders in ECOWAS, Nigeria and Kenya, in French and English.',
      },
    ],
    lead: {
      title: 'Stay informed',
      text: 'Get ProfityX news (new features, MT5 EA, calendar). No spam, unsubscribe at any time.',
      emailLabel: 'Your email',
      consent: 'I agree to receive emails from ProfityX and I understand the risk warning.',
      submit: 'Subscribe',
      success: 'Thank you! Your subscription is saved.',
      errors: {
        invalid_email: 'Invalid email address.',
        consent: 'Please accept to continue.',
        rate_limited: 'Too many attempts. Please try again in a few minutes.',
        generic: 'Something went wrong. Please try again shortly.',
      },
    },
    finalCta: {
      title: 'Try ProfityX with 20 free credits',
      text: 'No card required. You see the cost of each action before you run it.',
      cta: 'Create my account',
    },
  },
};
