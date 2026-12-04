import type { Lang } from '~/i18n/routes';

/**
 * Marqueurs utilisés dans les fichiers de contenu pour signaler une
 * information manquante. Une valeur qui en contient un est considérée
 * comme vide : le bloc correspondant ne s'affiche pas sur le site.
 */
const MISSING = /\[\s*(À|A)\s+(COMPL[ÉE]TER|CONFIRMER|ANNONCER)|\[\s*LISTE\s+À\s+FOURNIR/i;

export function isFilled(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim() !== '' && !MISSING.test(value);
  if (Array.isArray(value)) return value.some(isFilled);
  return true;
}

/** Renvoie la valeur si elle est renseignée, sinon `undefined`. */
export function filled<T>(value: T | null | undefined): T | undefined {
  return isFilled(value) ? (value as T) : undefined;
}

/**
 * Typographie : apostrophe courbe (l’IA, don’t) dans les deux langues.
 * Français : espaces insécables fines avant ; : ! ? et insécables à
 * l'intérieur des guillemets « ». Anglais : guillemets courbes “ ”.
 */
export function typo(input: string, lang: Lang): string {
  const out = input.replace(/(\p{L})'(\p{L})/gu, '$1\u2019$2');
  if (lang !== 'fr') return out.replace(/"([^"\n]+)"/g, '\u201c$1\u201d');
  return out
    .replace(/ ([;:!?])(?=\s|$|<)/g, '\u202f$1')
    .replace(/« /g, '«\u00a0')
    .replace(/ »/g, '\u00a0»')
    .replace(/(\d) (\d{3})(?!\d)/g, '$1\u202f$2');
}

const RAW_KEY = /^(lien|url|href|email|telephone|telephoneLien|whatsapp|id|cle|logo|photo|image|fichier)$/i;
/** Valeur brute : un seul mot (adresse, identifiant) ou un numéro de téléphone. */
const RAW_VALUE = /^(\S+|\+?[\d\s().-]+)$/;

/** Applique `typo` à toutes les chaînes d'un objet (contenu chargé depuis YAML). */
export function deepTypo<T>(data: T, lang: Lang): T {
  if (typeof data === 'string') return typo(data, lang) as T;
  if (Array.isArray(data)) return data.map((d) => deepTypo(d, lang)) as T;
  if (data && typeof data === 'object' && !(data instanceof Date)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(data)) {
      // On ne touche pas aux adresses, e-mails, numéros, identifiants…
      // (mais un message d'erreur rangé sous la clé « email » reste du texte).
      const raw = RAW_KEY.test(k) && typeof v === 'string' && RAW_VALUE.test(v.trim());
      out[k] = raw ? v : deepTypo(v, lang);
    }
    return out as T;
  }
  return data;
}

/** Champ bilingue { fr, en } → valeur dans la langue demandée. */
export type Bilingue<T = string> = { fr: T; en: T };
export function pick<T>(value: Bilingue<T>, lang: Lang): T {
  return value[lang];
}

/** Petit formatage de texte : **gras** et retour à la ligne → <br>. Le reste est échappé. */
export function richText(input: string): string {
  const escaped = input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  return escaped.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
}

const MONTHS: Record<Lang, string[]> = {
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

export function formatDate(date: Date, lang: Lang): { day: string; month: string; year: string; iso: string } {
  return {
    day: String(date.getUTCDate()).padStart(2, '0'),
    month: MONTHS[lang][date.getUTCMonth()] ?? '',
    year: String(date.getUTCFullYear()),
    iso: date.toISOString().slice(0, 10),
  };
}

function inline(input: string): string {
  const escaped = input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  return escaped
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:|tel:|\/)[^)\s]+)\)/g, (_m, label: string, href: string) => {
      const ext = /^https?:/.test(href);
      return `<a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
    });
}

/**
 * Texte long (pages légales, biographie) : une ligne vide sépare deux
 * paragraphes, une ligne qui commence par « - » devient un point de liste.
 * Gère aussi **gras** et [lien](https://…). Le reste est échappé.
 * Les lignes qui contiennent un marqueur « [À COMPLÉTER…] » sont ignorées.
 */
export function richBlocks(input: string): string {
  return input
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      // Une ligne qui contient « [À COMPLÉTER…] » n'est pas affichée.
      const lines = block
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l && !MISSING.test(l));
      if (!lines.length) return '';
      if (lines.every((l) => l.startsWith('- '))) {
        return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
      }
      return `<p>${lines.map(inline).join('<br>')}</p>`;
    })
    .join('');
}
