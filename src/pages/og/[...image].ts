/**
 * Images de partage : /og/fr/accueil.png, /og/en/sadia.png…
 * Une image par page et par langue, construite à partir du titre SEO
 * (voir src/lib/og.ts). Aucune image pour Merci et 404 (non indexées) :
 * elles reprennent celle de l'accueil.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, getEntry } from 'astro:content';
import { LANGS, type Lang, type RouteKey } from '~/i18n/routes';
import { ogImage, ogText } from '~/lib/og';
import { typo } from '~/lib/text';

/** Clé de page → fichier de contenu (src/content/pages/<langue>/<fichier>.yaml). */
const PAGES: Partial<Record<RouteKey, string>> = {
  accueil: 'accueil',
  services: 'services',
  sadia: 'sadia',
  fondatrice: 'morelle-atin',
  aPropos: 'a-propos',
  guide: 'guide-data',
  contact: 'contact',
  mentions: 'mentions-legales',
  confidentialite: 'confidentialite',
};

export const getStaticPaths = (async () => {
  const paths = [];
  for (const lang of LANGS) {
    for (const [key, slug] of Object.entries(PAGES)) {
      const entry = await getEntry('pages', `${lang}/${slug}`);
      if (!entry) continue;
      paths.push({ params: { image: `${lang}/${key}.png` }, props: { lang, key, seo: entry.data.seo.titre } });
    }
    const services = await getCollection('services', (e) => e.id.startsWith(`${lang}/`));
    for (const s of services) {
      paths.push({
        params: { image: `${lang}/${s.data.cle}.png` },
        props: { lang, key: s.data.cle, seo: s.data.seo.titre },
      });
    }
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { lang, key, seo } = props as { lang: Lang; key: string; seo: string };
  const { titre, sousTitre } = ogText(typo(seo, lang));
  const png = await ogImage({ titre, sousTitre, sadia: key === 'sadia' });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
