/**
 * Consentement aux cookies et outils de mesure (GA4, pixel Meta).
 *
 * - Rien n'est chargé tant que la personne n'a pas cliqué sur « Accepter ».
 * - Le choix est gardé 6 mois dans le navigateur, puis redemandé.
 * - Le lien « Gérer les cookies » (pied de page) rouvre le bandeau.
 * - Un envoi de formulaire réussi est compté comme « lead » :
 *   sur la page Merci, ou sur place pour la lettre d'information.
 */

type Choix = 'oui' | 'non';

const CLE = 'dimo-cookies';
const DUREE_MS = 182 * 24 * 60 * 60 * 1000;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean; version?: string; callMethod?: (...args: unknown[]) => void; push?: unknown };
    _fbq?: unknown;
  }
}

function lireChoix(): Choix | null {
  try {
    const brut = localStorage.getItem(CLE);
    if (!brut) return null;
    const { choix, date } = JSON.parse(brut) as { choix: Choix; date: number };
    if (Date.now() - date > DUREE_MS) return null;
    return choix === 'oui' || choix === 'non' ? choix : null;
  } catch {
    return null;
  }
}

function enregistrer(choix: Choix): void {
  try {
    localStorage.setItem(CLE, JSON.stringify({ choix, date: Date.now() }));
  } catch {
    /* navigation privée : le bandeau reviendra à la prochaine visite */
  }
}

function chargerScript(src: string): void {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.append(script);
}

function chargerGA4(id: string): void {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag attend l'objet « arguments » lui-même.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id);
  chargerScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
}

function chargerMeta(id: string): void {
  if (window.fbq) return;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue!.push(args);
  } as NonNullable<Window['fbq']>;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;
  chargerScript('https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', id);
  fbq('track', 'PageView');
}

/** Efface les cookies de mesure déjà déposés (après un refus). */
function effacerCookies(): void {
  const domaines = ['', location.hostname, `.${location.hostname.replace(/^www\./, '')}`];
  for (const cookie of document.cookie.split(';')) {
    const nom = cookie.split('=')[0]?.trim() ?? '';
    if (!/^(_ga|_gid|_gat|_fbp|_fbc)/.test(nom)) continue;
    for (const domaine of domaines) {
      document.cookie = `${nom}=; Max-Age=0; path=/${domaine ? `; domain=${domaine}` : ''}`;
    }
  }
}

export function initConsent(): void {
  const bandeau = document.querySelector<HTMLElement>('[data-cookies]');
  if (!bandeau || bandeau.dataset.ready) return;
  bandeau.dataset.ready = '1';

  const ga4 = bandeau.dataset.ga4 ?? '';
  const meta = bandeau.dataset.meta ?? '';
  const pagesMerci = (bandeau.dataset.merci ?? '').split(' ');
  let actif = false;

  const lead = (formulaire: string) => {
    if (!actif) return;
    window.gtag?.('event', 'generate_lead', { form_type: formulaire });
    window.fbq?.('track', 'Lead', { content_name: formulaire });
  };

  const activer = () => {
    if (actif) return;
    actif = true;
    if (ga4) chargerGA4(ga4);
    if (meta) chargerMeta(meta);
    // Page Merci : l'envoi du formulaire est compté ici (avec ou sans JavaScript).
    const formulaire = new URLSearchParams(location.search).get('formulaire');
    if (formulaire && pagesMerci.includes(location.pathname)) lead(formulaire);
  };

  const ouvrir = () => {
    bandeau.hidden = false;
    document.documentElement.setAttribute('data-cookies-open', '');
  };
  const fermer = () => {
    bandeau.hidden = true;
    document.documentElement.removeAttribute('data-cookies-open');
  };

  bandeau.addEventListener('click', (event) => {
    const bouton = (event.target as Element).closest<HTMLButtonElement>('[data-consent]');
    if (!bouton) return;
    const choix = bouton.dataset.consent === 'oui' ? 'oui' : 'non';
    const avant = lireChoix();
    enregistrer(choix);
    fermer();
    if (choix === 'oui') activer();
    else if (avant === 'oui' || actif) {
      // Les outils déjà chargés ne peuvent pas être arrêtés : on efface
      // leurs cookies et on recharge la page, sans eux.
      effacerCookies();
      location.reload();
    }
  });

  document.querySelectorAll<HTMLElement>('[data-cookie-settings]').forEach((lien) => {
    lien.addEventListener('click', () => {
      ouvrir();
      bandeau.querySelector<HTMLButtonElement>('[data-consent="oui"]')?.focus();
    });
  });

  // La lettre d'information s'envoie sans quitter la page : on la compte ici.
  document.addEventListener('dimo:envoi', (event) => {
    const formulaire = (event as CustomEvent<{ formulaire: string }>).detail.formulaire;
    if (formulaire === 'newsletter') lead(formulaire);
  });

  const choix = lireChoix();
  if (choix === 'oui') activer();
  else if (choix === null) ouvrir();
}
