import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse as parseYaml } from 'yaml';
import { pageSchema, serviceSchema, siteSchema } from './content/schemas';

const bi = z.object({ fr: z.string(), en: z.string() });

/** Textes communs (menu, pied de page, formulaires) : src/content/site/fr.yaml et en.yaml */
const site = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/site' }),
  schema: siteSchema,
});

/** Coordonnées, réseaux sociaux, mesure d'audience : src/content/reglages.yaml */
const reglages = defineCollection({
  loader: glob({ pattern: 'reglages.yaml', base: './src/content' }),
  schema: z.object({
    contact: z.object({
      email: z.string(),
      telephone: z.string(),
      telephoneLien: z.string(),
      whatsapp: z.string(),
      adresse: z.string().default(''),
      /** Ville et pays affichés, dans chaque langue */
      ville: bi,
      carteLien: z.string().default(''),
    }),
    reseaux: z.array(
      z.object({
        entite: z.string(),
        reseau: z.enum(['facebook', 'linkedin', 'tiktok', 'instagram', 'youtube', 'x']),
        url: z.string().default(''),
      }),
    ),
    linkedinMorelle: z.string().default(''),
    mesure: z.object({
      ga4: z.string().default(''),
      metaPixel: z.string().default(''),
    }),
    formulaire: z.object({
      action: z.string(),
    }),
  }),
});

/** Textes de chaque page : src/content/pages/fr/*.yaml et en/*.yaml */
const pages = defineCollection({
  loader: glob({ pattern: '{fr,en}/*.yaml', base: './src/content/pages' }),
  schema: pageSchema,
});

/** Les 4 services : src/content/services/fr/*.yaml et en/*.yaml */
const services = defineCollection({
  loader: glob({ pattern: '{fr,en}/*.yaml', base: './src/content/services' }),
  schema: serviceSchema,
});

/** Événements à venir (un fichier par événement) : src/content/evenements/ */
const evenements = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/evenements' }),
  schema: z.object({
    publie: z.boolean().default(true),
    date: z.coerce.date(),
    heure: z.string().default(''),
    titre: bi,
    description: bi.optional(),
    lieu: bi.optional(),
    lien: z.string().default(''),
  }),
});

/** Intervenants du SADIA (un fichier par personne) : src/content/intervenants/ */
const intervenants = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/intervenants' }),
  schema: z.object({
    publie: z.boolean().default(true),
    edition: z.number(),
    ordre: z.number().default(100),
    nom: z.string(),
    photo: z.string().default(''),
    fonction: bi,
    organisation: z.string().default(''),
    sujet: bi.optional(),
    lien: z.string().default(''),
  }),
});

/** Programme du SADIA (un fichier par temps fort) : src/content/programme/ */
const programme = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/programme' }),
  schema: z.object({
    publie: z.boolean().default(true),
    edition: z.number(),
    jour: z.coerce.date(),
    heure: z.string().default(''),
    titre: bi,
    description: bi.optional(),
    intervenants: z.array(z.string()).default([]),
  }),
});

/** Lit une liste YAML (éventuellement vide) et donne à chaque ligne l'identifiant de son logo. */
function listeLogos(text: string) {
  const data = parseYaml(text) as Array<Record<string, unknown>> | null;
  const items = (data ?? []).map((item) => ({ ...item, id: String(item.logo) }));
  // Liste encore vide : une ligne vide (sans logo, donc jamais affichée)
  // évite les avertissements « collection vide » à chaque construction.
  return items.length ? items : [{ id: '_vide', logo: '', nom: '' }];
}

const logoEntry = z.object({
  logo: z.string(),
  nom: z.string(),
  lien: z.string().default(''),
  ordre: z.number().default(100),
});

/** Partenaires : src/content/partenaires.yaml + logos dans assets/partenaires/ */
const partenaires = defineCollection({
  loader: file('./src/content/partenaires.yaml', { parser: listeLogos }),
  schema: logoEntry.extend({ editions: z.array(z.number()).default([]) }),
});

/** Clients : src/content/clients.yaml + logos dans assets/clients/ */
const clients = defineCollection({
  loader: file('./src/content/clients.yaml', { parser: listeLogos }),
  schema: logoEntry,
});

/** Lit la liste des photos et donne à chaque ligne l'identifiant de son fichier. */
function listePhotos(text: string) {
  const data = parseYaml(text) as Array<Record<string, unknown>> | null;
  return (data ?? []).map((item) => ({ ...item, id: String(item.fichier) }));
}

/** Textes alternatifs des photos : src/content/photos.yaml */
const photos = defineCollection({
  loader: file('./src/content/photos.yaml', { parser: listePhotos }),
  schema: z.object({ fichier: z.string(), alt: bi }),
});

export const collections = {
  photos,
  site,
  reglages,
  pages,
  services,
  evenements,
  intervenants,
  programme,
  partenaires,
  clients,
};
