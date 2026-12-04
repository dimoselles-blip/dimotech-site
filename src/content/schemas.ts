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
  filAriane: z.object({ aria: s, accueil: s }),
  visionneuse: z.object({ aria: s, ouvrir: s, fermer: s, precedente: s, suivante: s }),
  faq: z.object({ etiquette: s }),
  /** Petits libellés réutilisés dans plusieurs composants */
  libelles: z.object({ etape: s, logoAccueil: s, voirLa: s, champPiege: s, sommaire: s }),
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
      telephone: s,
      longueur: s,
      limite: s,
    }),
    /* Page affichée par form.php quand le navigateur n'exécute pas le JavaScript */
    pageErreur: z.object({ titre: s, texte: s, retour: s }),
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
  cookies: z.object({ aria: s, texte: s, accepter: s, refuser: s, lien: s }),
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

/* Briques communes aux pages intérieures */
const hero = z.object({ etiquette: s, titre: s, texte: s.default('') });
const faqBlock = z.object({
  ...section,
  intro: s.default(''),
  items: z.array(z.object({ question: s, reponse: s })),
});
const cta = z.object({ titre: s, texte: s, bouton: s });
const chiffre = z.object({ valeur: s, label: s });
const cles = z.enum(['conseil', 'formation', 'solutions', 'communication']);

/** Vue d'ensemble des services : /services/ */
const services = z.object({
  page: z.literal('services'),
  seo,
  hero,
  liste: z.object({ ...section, intro: s.default(''), lien: s }),
  combinaisons: z.object({
    ...section,
    intro: s,
    items: z.array(z.object({ titre: s, texte: s, poles: z.array(cles) })),
  }),
  cta,
});

/** Page SADIA */
const sadia = z.object({
  page: z.literal('sadia'),
  seo,
  hero: z.object({
    etiquette: s,
    nom: s,
    slogan: s,
    editionLabel: s,
    edition: s.default(''),
    editionVide: s,
    boutonAttente: s,
    boutonPartenaire: s,
    legendePhoto: s,
  }),
  /** Dates de la prochaine édition (format AAAA-MM-JJ) : servent aux données structurées. */
  prochaineEdition: z.object({
    nom: s,
    debut: s.default(''),
    fin: s.default(''),
    lieu: s.default(''),
    ville: s.default(''),
  }),
  sommet: z.object({
    ...section,
    texte: s,
    publicsTitre: s,
    publics: z.array(s),
    legendePhoto: s,
  }),
  chiffres: z.object({ ...section, items: z.array(chiffre) }),
  galerie: z.object({ ...section, intro: s.default(''), credit: s }),
  gala: z.object({ ...section, date: s, texte: s }),
  programme: z.object({ ...section, edition: z.number(), vide: s }),
  intervenants: z.object({ ...section, edition: z.number(), vide: s }),
  partenaires: z.object({ ...section, edition: z.number() }),
  partenariat: z.object({
    ...section,
    texte: s,
    niveauxTitre: s,
    niveaux: z.array(z.object({ nom: s, texte: s })),
    formTitre: s,
  }),
  attente: z.object({ ...section, texte: s }),
  faq: faqBlock,
  organisation: z.object({ texte: s, lien: s }),
});

/** Page Fondatrice : /morelle-atin/ */
const fondatrice = z.object({
  page: z.literal('fondatrice'),
  seo,
  hero: z.object({ etiquette: s, nom: s, titre: s, intro: s }),
  parcours: z.object({
    ...section,
    etapes: z.array(z.object({ repere: s, titre: s, texte: s.default('') })),
  }),
  aujourdhui: z.object({ ...section, texte: s.default(''), items: z.array(s) }),
  interventions: z.object({
    ...section,
    items: z.array(z.object({ date: s, titre: s, texte: s.default('') })),
  }),
  certifications: z.object({ ...section, items: z.array(s) }),
  inviter: cta,
  linkedin: s,
  /** Domaines d'expertise (données structurées, invisibles à l'écran) */
  expertises: z.array(s).default([]),
});

/** Page À propos */
const aPropos = z.object({
  page: z.literal('aPropos'),
  seo,
  hero,
  histoire: z.object({ ...section, texte: s, legendePhoto: s }),
  mission: z.object({ etiquette: s, texte: s }),
  entites: z.object({
    ...section,
    items: z.array(
      z.object({ nom: s, texte: s, lien: s.default(''), bouton: s.default(''), externe: z.boolean().default(false) }),
    ),
  }),
  valeurs: z.object({ ...section, items: z.array(z.object({ titre: s, texte: s })) }),
  chiffres: z.object({ ...section, items: z.array(chiffre) }),
  partenaires: z.object({ ...section }),
  fondatrice: cta,
});

/** Page Guide gratuit (landing sans distraction) */
const guide = z.object({
  page: z.literal('guide'),
  seo,
  hero: z.object({ etiquette: s, titre: s, texte: s }),
  apprendreTitre: s,
  pourQuiTitre: s,
  pourQui: z.array(s),
  retour: s,
});

/** Page Contact */
const contact = z.object({
  page: z.literal('contact'),
  seo,
  hero,
  formTitre: s,
  direct: z.object({
    titre: s,
    texte: s.default(''),
    whatsapp: s,
    whatsappAide: s.default(''),
    telephone: s,
    email: s,
    adresse: s,
    /** Bouton qui charge la carte Google Maps (seulement si l'adresse est renseignée) */
    carte: s,
    carteNote: s.default(''),
  }),
});

/** Page Merci : un message par type de formulaire (?formulaire=guide…) */
const message = z.object({ titre: s, texte: s });
const merci = z.object({
  page: z.literal('merci'),
  seo,
  etiquette: s,
  defaut: message,
  messages: z.object({
    guide: message,
    contact: message,
    newsletter: message,
    attente: message,
    partenaire: message,
  }),
  liensTitre: s,
  liens: z.array(z.object({ label: s, cle: s })),
});

/** Page 404 */
const erreur = z.object({
  page: z.literal('erreur'),
  seo,
  etiquette: s,
  titre: s,
  texte: s,
  liensTitre: s,
  liens: z.array(z.object({ label: s, cle: s })),
});

/** Page simple (mentions légales, confidentialité…) : titre + blocs de texte. */
const simple = z.object({
  page: z.literal('simple'),
  seo,
  etiquette: s,
  titre: s,
  intro: s.default(''),
  miseAJour: s.default(''),
  blocs: z.array(z.object({ titre: s, texte: s })),
});

export const pageSchema = z.discriminatedUnion('page', [
  accueil,
  services,
  sadia,
  fondatrice,
  aPropos,
  guide,
  contact,
  merci,
  erreur,
  simple,
]);

/* ---------- Services ---------- */

const item = z.object({ titre: s, texte: s });

export const serviceSchema = z.object({
  cle: cles,
  ordre: z.number(),
  titre: s,
  resume: s,
  motsCles: z.array(s).default([]),
  seo: seo,
  hero: z.object({ etiquette: s, titre: s, texte: s }),
  /** Photo facultative (nom du fichier dans assets/photos, sans extension) */
  photo: z.object({ fichier: s, legende: s }).optional(),
  livrables: z.object({ ...section, intro: s.default(''), items: z.array(item) }),
  /** Offre mise en avant (ex. « L'IA au bureau » sur la page Formation) */
  offre: z
    .object({
      ...section,
      meta: z.array(s).default([]),
      texte: s,
      pointsTitre: s,
      points: z.array(s),
      optionsTitre: s.default(''),
      options: z.array(s).default([]),
    })
    .optional(),
  etapes: z.object({ ...section, items: z.array(item) }),
  pourQui: z.object({ ...section, items: z.array(s) }),
  /** Encadré (ex. renvoi des particuliers vers l'Academy) */
  encadre: z.object({ titre: s, texte: s, bouton: s, lien: s }).optional(),
  references: z.object({
    ...section,
    texte: s.default(''),
    items: z.array(z.object({ client: s, texte: s })).default([]),
  }),
  faq: faqBlock,
  cta,
});

export type ServiceData = z.infer<typeof serviceSchema>;
export { lien };
