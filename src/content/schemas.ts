import { z } from 'astro/zod';

/*
 * Structure attendue des fichiers de contenu. Si un champ obligatoire
 * manque ou est mal écrit, `npm run build` s'arrête et indique lequel.
 */

const s = z.string();
const seo = z.object({ titre: s, description: s });
const lien = z.object({ label: s, href: s.default('') });

/* ---------- Textes communs ---------- */

const champ = z.object({ label: s, aide: s.default(''), placeholder: s.default('') });
const option = z.object({ valeur: s, label: s, aide: s.default('') });

export const siteSchema = z.object({
  nomSite: s,
  description: s,
  lienEvitement: s,
  navigation: z.array(z.object({ cle: s, label: s })),
  boutonGuide: s,
  menu: z.object({ ouvrir: s, fermer: s, ouvrirAria: s, fermerAria: s, navAria: s }),
  langue: z.object({ aria: s, fr: s, en: s }),
  nouvelOnglet: s,
  whatsapp: z.object({ label: s }),
  piedDePage: z.object({
    accroche: s,
    texte: s,
    bouton: s,
    titreNavigation: s,
    titreContact: s,
    titreReseaux: s,
    titreGroupe: s,
    groupe: z.array(z.object({ nom: s, texte: s, lien: s.default('') })),
    newsletter: z.object({ titre: s, texte: s }),
    mentions: s,
    confidentialite: s,
    cookies: s,
    societe: s,
    droits: s,
    creditPhotos: s,
    retourHaut: s,
    whatsapp: s,
    telephone: s,
    email: s,
    adresse: s,
  }),
  guide: z.object({
    etiquette: s,
    titre: s,
    texte: s,
    points: z.array(s),
    couverture: z.object({ surtitre: s, titre: s, soustitre: s, edition: s }),
    court: z.object({ titre: s, texte: s }),
  }),
  formulaires: z.object({
    obligatoire: s,
    facultatif: s,
    envoiEnCours: s,
    succes: s,
    confidentialiteLien: s,
    erreurs: z.object({
      requis: s,
      email: s,
      choix: s,
      consentement: s,
      envoi: s,
      resume: s,
    }),
    champs: z.record(s, champ),
    options: z.record(s, z.array(option)),
    consentement: z.object({ guide: s, contact: s, newsletter: s, sadia: s }),
    boutons: z.object({
      guide: s,
      contact: s,
      newsletter: s,
      attente: s,
      partenaire: s,
    }),
    noteGuide: s,
  }),
  cookies: z.object({ texte: s, accepter: s, refuser: s, lien: s }),
});

/* ---------- Pages ---------- */

const section = { etiquette: s, titre: s };

const accueil = z.object({
  page: z.literal('accueil'),
  seo,
  hero: z.object({
    etiquette: s,
    titre: z.array(s).min(1),
    sousTitre: s,
    boutonGuide: s,
    boutonProjet: s,
    legende: s.default(''),
  }),
  preuves: z.object({
    etiquette: s,
    chiffres: z.array(
      z.object({
        valeur: z.number(),
        prefixe: s.default(''),
        suffixe: s.default(''),
        compter: z.boolean().default(true),
        label: s,
      }),
    ),
    logosTitre: s,
  }),
  services: z.object({ ...section, intro: s, lienTous: s, lienService: s }),
  methode: z.object({
    ...section,
    intro: s,
    etapes: z.array(z.object({ titre: s, texte: s })),
    bouton: s,
    dureeDiagnostic: s.default(''),
  }),
  offrePhare: z.object({
    ...section,
    meta: z.array(s),
    texte: s,
    pointsTitre: s,
    points: z.array(s),
    bouton: s,
  }),
  academy: z.object({ etiquette: s, nom: s, texte: s, slogan: s, bouton: s }),
  sadia: z.object({
    etiquette: s,
    nom: s,
    slogan: s,
    texte: s,
    prochaineEditionLabel: s,
    prochaineEdition: s.default(''),
    prochaineEditionVide: s,
    faits: z.array(z.object({ label: s, valeur: s })),
    bouton: s,
    legendePhoto: s,
  }),
  fondatrice: z.object({
    etiquette: s,
    citation: s.default(''),
    nom: s,
    titre: s,
    bouton: s,
  }),
  evenements: z.object({ ...section, lien: s }),
});

/** Page simple (mentions légales, confidentialité…) : titre + blocs de texte. */
const simple = z.object({
  page: z.literal('simple'),
  seo,
  etiquette: s,
  titre: s,
  miseAJour: s.default(''),
  blocs: z.array(z.object({ titre: s, texte: s })),
});

export const pageSchema = z.discriminatedUnion('page', [accueil, simple]);

/* ---------- Services ---------- */

const item = z.object({ titre: s, texte: s });

export const serviceSchema = z.object({
  cle: z.enum(['conseil', 'formation', 'solutions', 'communication']),
  ordre: z.number(),
  titre: s,
  resume: s,
  motsCles: z.array(s).default([]),
  seo: seo.optional(),
  hero: z.object({ etiquette: s, titre: s, texte: s }).optional(),
  livrables: z.object({ ...section, intro: s.default(''), items: z.array(item) }).optional(),
  etapes: z.object({ ...section, items: z.array(item) }).optional(),
  pourQui: z.object({ ...section, items: z.array(s) }).optional(),
  references: z.object({ ...section, texte: s.default('') }).optional(),
  faq: z
    .object({ ...section, items: z.array(z.object({ question: s, reponse: s })) })
    .optional(),
  cta: z.object({ titre: s, texte: s, bouton: s }).optional(),
});

export type ServiceData = z.infer<typeof serviceSchema>;
export { lien };
