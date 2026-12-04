/**
 * Table des adresses du site, en français et en anglais.
 * Chaque page a une clé ; le sélecteur FR/EN s'en sert pour trouver
 * la page équivalente dans l'autre langue.
 */
export const LANGS = ['fr', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'fr';

export const ROUTES = {
  accueil: { fr: '/', en: '/en/' },
  services: { fr: '/services/', en: '/en/services/' },
  conseil: { fr: '/services/conseil-data-ia/', en: '/en/services/data-ai-consulting/' },
  formation: { fr: '/services/formation-entreprise/', en: '/en/services/corporate-training/' },
  solutions: { fr: '/services/solutions-numeriques/', en: '/en/services/digital-solutions/' },
  communication: {
    fr: '/services/communication-digitale/',
    en: '/en/services/digital-communication/',
  },
  sadia: { fr: '/sadia/', en: '/en/sadia/' },
  fondatrice: { fr: '/morelle-atin/', en: '/en/morelle-atin/' },
  aPropos: { fr: '/a-propos/', en: '/en/about/' },
  guide: { fr: '/guide-data/', en: '/en/data-guide/' },
  contact: { fr: '/contact/', en: '/en/contact/' },
  merci: { fr: '/merci/', en: '/en/thank-you/' },
  mentions: { fr: '/mentions-legales/', en: '/en/legal-notice/' },
  confidentialite: { fr: '/confidentialite/', en: '/en/privacy/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof ROUTES;

export const ACADEMY_URL = 'https://academy.dimotech.fr';

export function route(key: RouteKey, lang: Lang): string {
  return ROUTES[key][lang];
}

/** Retrouve la clé d'une page à partir de son adresse (avec ou sans / final). */
export function routeKeyFromPath(pathname: string): RouteKey | undefined {
  const clean = pathname.endsWith('/') ? pathname : `${pathname}/`;
  for (const [key, paths] of Object.entries(ROUTES)) {
    if (paths.fr === clean || paths.en === clean) return key as RouteKey;
  }
  return undefined;
}

export function langFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'fr';
}

/** Adresse de la page équivalente dans l'autre langue (accueil par défaut). */
export function alternatePath(pathname: string, target: Lang): string {
  const key = routeKeyFromPath(pathname);
  return key ? ROUTES[key][target] : ROUTES.accueil[target];
}

/** Sujets du formulaire de contact, utilisables dans l'adresse : /contact/?sujet=formation */
export const SUJETS = [
  'conseil',
  'formation',
  'solutions',
  'communication',
  'intervention',
  'sadia',
  'autre',
] as const;
export type Sujet = (typeof SUJETS)[number];

export function contactUrl(lang: Lang, sujet?: Sujet): string {
  const base = ROUTES.contact[lang];
  return sujet ? `${base}?sujet=${sujet}` : base;
}
