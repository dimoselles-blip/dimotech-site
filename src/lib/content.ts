import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { Lang } from '~/i18n/routes';
import { images, image, nameFromFile, type AssetImage } from './images';
import { deepTypo, isFilled } from './text';

type PageData = CollectionEntry<'pages'>['data'];
export type PageOf<K extends PageData['page']> = Extract<PageData, { page: K }>;
export type SiteData = CollectionEntry<'site'>['data'];
export type Reglages = CollectionEntry<'reglages'>['data'];
export type Service = CollectionEntry<'services'>['data'] & { id: string };

/** Texte alternatif d'une photo (src/content/photos.yaml), dans la langue demandée. */
export async function photoAlt(name: string, lang: Lang): Promise<string> {
  const entry = await getEntry('photos', name);
  return entry?.data.alt[lang] ?? '';
}

export async function getSite(lang: Lang): Promise<SiteData> {
  const entry = await getEntry('site', lang);
  if (!entry) throw new Error(`Fichier de contenu manquant : src/content/site/${lang}.yaml`);
  return deepTypo(entry.data, lang);
}

export async function getReglages(): Promise<Reglages> {
  const entry = await getEntry('reglages', 'reglages');
  if (!entry) throw new Error('Fichier de contenu manquant : src/content/reglages.yaml');
  return entry.data;
}

export async function getPage<K extends PageData['page']>(
  kind: K,
  slug: string,
  lang: Lang,
): Promise<PageOf<K>> {
  const entry = await getEntry('pages', `${lang}/${slug}`);
  if (!entry) throw new Error(`Fichier de contenu manquant : src/content/pages/${lang}/${slug}.yaml`);
  if (entry.data.page !== kind) {
    throw new Error(`src/content/pages/${lang}/${slug}.yaml : « page: ${kind} » attendu.`);
  }
  return deepTypo(entry.data as PageOf<K>, lang);
}

export async function getServices(lang: Lang): Promise<Service[]> {
  const entries = await getCollection('services', (e) => e.id.startsWith(`${lang}/`));
  return entries
    .map((e) => deepTypo({ ...e.data, id: e.id }, lang))
    .sort((a, b) => a.ordre - b.ordre);
}

export async function getService(lang: Lang, cle: Service['cle']): Promise<Service> {
  const all = await getServices(lang);
  const found = all.find((s) => s.cle === cle);
  if (!found) throw new Error(`Service « ${cle} » introuvable dans src/content/services/${lang}/`);
  return found;
}

/** Événements publiés et à venir, du plus proche au plus lointain. */
export async function getUpcomingEvents(lang: Lang) {
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const entries = await getCollection('evenements', (e) => e.data.publie && e.data.date >= today);
  return entries
    .sort((a, b) => a.data.date.getTime() - b.data.date.getTime())
    .map((e) => ({
      id: e.id,
      date: e.data.date,
      heure: e.data.heure,
      titre: e.data.titre[lang],
      description: e.data.description?.[lang] ?? '',
      lieu: e.data.lieu?.[lang] ?? '',
      lien: e.data.lien,
    }))
    .filter((e) => isFilled(e.titre))
    .map((e) => deepTypo(e, lang));
}

export interface Logo {
  nom: string;
  lien: string;
  img: AssetImage;
}

/**
 * Logos d'un dossier (assets/partenaires ou assets/clients). Tous les
 * fichiers présents sont affichés ; le fichier YAML sert à donner le
 * nom exact, un lien et l'ordre.
 */
async function logos(collection: 'partenaires' | 'clients'): Promise<Logo[]> {
  const entries = await getCollection(collection);
  const files = images(collection);
  const used = new Set<string>();
  const out: Array<Logo & { ordre: number }> = [];
  for (const e of entries) {
    const img = image(`${collection}/${e.data.logo}`);
    if (!img) continue;
    used.add(img.path);
    out.push({ nom: e.data.nom, lien: isFilled(e.data.lien) ? e.data.lien : '', img, ordre: e.data.ordre });
  }
  for (const img of files) {
    if (used.has(img.path)) continue;
    out.push({ nom: nameFromFile(img.name), lien: '', img, ordre: 1000 });
  }
  return out.sort((a, b) => a.ordre - b.ordre);
}

export const getPartenaires = () => logos('partenaires');
export const getClients = () => logos('clients');

/** Programme d'une édition du SADIA, trié par jour puis par heure. */
export async function getProgramme(edition: number, lang: Lang) {
  const entries = await getCollection('programme', (e) => e.data.publie && e.data.edition === edition);
  return entries
    .map((e) => ({
      id: e.id,
      jour: e.data.jour,
      heure: e.data.heure,
      titre: e.data.titre[lang],
      description: e.data.description?.[lang] ?? '',
      intervenants: e.data.intervenants,
    }))
    .filter((e) => isFilled(e.titre))
    .sort((a, b) => a.jour.getTime() - b.jour.getTime() || a.heure.localeCompare(b.heure))
    .map((e) => deepTypo(e, lang));
}

/** Intervenants d'une édition du SADIA, dans l'ordre choisi. */
export async function getIntervenants(edition: number, lang: Lang) {
  const entries = await getCollection('intervenants', (e) => e.data.publie && e.data.edition === edition);
  return entries
    .map((e) => ({
      id: e.id,
      ordre: e.data.ordre,
      nom: e.data.nom,
      photo: e.data.photo ? image(`intervenants/${e.data.photo}`) ?? image(e.data.photo) : undefined,
      fonction: e.data.fonction[lang],
      organisation: e.data.organisation,
      sujet: e.data.sujet?.[lang] ?? '',
      lien: isFilled(e.data.lien) ? e.data.lien : '',
    }))
    .filter((e) => isFilled(e.nom))
    .sort((a, b) => a.ordre - b.ordre || a.nom.localeCompare(b.nom, 'fr'))
    .map((e) => ({ ...deepTypo({ ...e, photo: undefined }, lang), photo: e.photo }));
}

/** Partenaires d'une édition (champ « editions » du fichier), ou tous si aucun n'est daté. */
export async function getPartenairesEdition(edition: number): Promise<Logo[]> {
  const all = await getPartenaires();
  const entries = await getCollection('partenaires');
  const dated = new Map(entries.map((e) => [e.data.nom, e.data.editions]));
  return all.filter((l) => {
    const eds = dated.get(l.nom);
    return !eds || eds.length === 0 || eds.includes(edition);
  });
}
