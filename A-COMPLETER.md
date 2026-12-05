# À compléter, à confirmer, à faire valider

La liste de tout ce qui manque ou reste à relire sur le site, page par page.
Cochez au fur et à mesure. Pour savoir comment modifier un fichier, voir
`MODIFIER-LE-CONTENU.md`.

| Marqueur | Sur le site |
|---|---|
| **[À COMPLÉTER]** | Information manquante : le bloc **ne s'affiche pas** tant qu'elle n'est pas remplie. |
| **[À CONFIRMER]** / **[À ANNONCER]** | Information à vérifier ou à venir : **ne s'affiche pas** non plus. |
| **[À FAIRE VALIDER]** | Texte rédigé à partir du brief, **affiché**, mais à relire par Morelle. Une fois validé, supprimez la note `# [À FAIRE VALIDER]`. |

Tous les chemins commencent par `src/content/`. Quand une information est
en français et en anglais, il y a un fichier dans `fr/` et un dans `en/` :
pensez aux deux.

---

## 1. Pour la mise en ligne (prioritaire)

- [ ] **Clé API Brevo** et **numéros des 5 listes** (Guide data, Prospects
      entreprises, SADIA 2027, Partenaires SADIA, Newsletter). Ils vont dans
      `api/config.php`, sur le serveur seulement, jamais sur GitHub : voir
      `BREVO.md`, étapes 1 à 7.
- [ ] **Anciennes adresses du site** actuel (Horizons), pour les
      redirections : `public/.htaccess`, paragraphe 3 (voir `DEPLOIEMENT.md`,
      « Rediriger les anciennes adresses »).
- [ ] **Bascule de dimotech.fr** du site Horizons vers le nouveau site
      (`DEPLOIEMENT.md`, étape 7).
- [ ] **Automatisation Brevo** qui envoie le guide PDF (`BREVO.md`, étape 8).
- [ ] *(Facultatif)* Identifiants **Google Analytics 4** et **pixel Meta** :
      `reglages.yaml`, bloc `mesure`. Vides = aucun outil de mesure, aucun
      bandeau cookies.

## 2. Partout sur le site : `reglages.yaml`

- [ ] **[À COMPLÉTER]** `adresse` : adresse postale complète (pied de page,
      page Contact, mentions légales).
- [ ] *(Facultatif)* `carteLien` : lien Google Maps.
- [ ] **[À COMPLÉTER]** `reseaux` : les 9 liens des réseaux sociaux. Une
      icône ne s'affiche que si son lien est rempli.
  - [ ] DIMO Tech : Facebook, TikTok
  - [ ] DIMO Tech Academy : LinkedIn, TikTok
  - [ ] SADIA : Facebook, LinkedIn, TikTok
  - [ ] Morelle ATIN : LinkedIn, TikTok
- [ ] **[À COMPLÉTER]** `linkedinMorelle` : profil LinkedIn de Morelle
      (bouton « Me suivre sur LinkedIn » de la page Fondatrice).

## 3. Accueil : `pages/fr/accueil.yaml` et `pages/en/accueil.yaml`

- [ ] **[À CONFIRMER]** `methode` → `dureeDiagnostic` : durée et format du
      diagnostic gratuit (ex. « 30 minutes, en visio ou à Cotonou »).
- [ ] **[À FAIRE VALIDER]** `offrePhare` : texte et points de l'offre
      « L'IA au bureau » (1 journée, sur devis).
- [ ] **[À FAIRE VALIDER]** `sadia` → `texte` : présentation du SADIA.
- [ ] **[À ANNONCER]** `sadia` → `prochaineEdition` : dates du SADIA 2027.
- [ ] **[À FAIRE VALIDER]** `fondatrice` → `citation` : la citation de
      Morelle.
- [ ] **[À FAIRE VALIDER]** (anglais) traduction des slogans du SADIA.
- [ ] **Références clients** : logos dans `assets/clients/` et liste dans
      `clients.yaml`. Le bandeau de logos ne s'affiche pas tant qu'il n'y en
      a aucun.
- [ ] **[À CONFIRMER]** Événement d'exemple « AI After-Work » du 28 janvier
      2027 : `evenements/2027-01-28-ai-after-work.yaml`. Confirmer la date,
      l'heure et le lieu, puis passer `publie` à `true`. Sinon, supprimer le
      fichier.

## 4. Services

**Vue d'ensemble** : `pages/fr/services.yaml`

- [ ] **[À FAIRE VALIDER]** Tous les textes.

**Les quatre pages** : `services/fr/…` et `services/en/…`

- [ ] **[À FAIRE VALIDER]** Conseil data & IA : tous les textes.
- [ ] **[À COMPLÉTER]** Conseil data & IA : références clients (bloc
      `references`).
- [ ] **[À FAIRE VALIDER]** Formation en entreprise : tous les textes.
- [ ] **[À CONFIRMER]** Formation en entreprise : les quatre options de la
      journée « L'IA au bureau » (diagnostic IA d'une heure, charte
      d'utilisation de l'IA, bibliothèque de 100 consignes, séance de
      questions un mois après). Confirmer chaque ligne.
- [ ] **[À COMPLÉTER]** Formation en entreprise : références clients.
- [ ] **[À FAIRE VALIDER]** Solutions numériques : tous les textes.
- [ ] **[À COMPLÉTER]** Solutions numériques : références clients.
- [ ] **[À FAIRE VALIDER]** Communication digitale : tous les textes.
- [ ] **[À COMPLÉTER]** Communication digitale : références clients.

## 5. SADIA : `pages/fr/sadia.yaml` et `pages/en/sadia.yaml`

- [ ] **[À ANNONCER]** `hero` → `edition` : dates et lieu du SADIA 2027.
- [ ] `prochaineEdition` : `debut`, `fin`, `lieu`, `ville` (format des dates
      `2027-08-26`). Une fois remplis, Google reçoit les informations de
      l'événement.
- [ ] **[À FAIRE VALIDER]** `sommet` : pourquoi le SADIA existe et à qui il
      s'adresse.
- [ ] **[À FAIRE VALIDER]** `gala` : texte de la soirée de gala.
- [ ] **[À FAIRE VALIDER]** `partenariat` → `texte`.
- [ ] **[À COMPLÉTER]** `partenariat` → `niveaux` : niveaux de partenariat
      (nom et contenu de chaque niveau). La liste ne s'affiche pas tant
      qu'elle est vide.
- [ ] **[À FAIRE VALIDER]** `faq` : questions et réponses.
- [ ] **[À FAIRE VALIDER]** (anglais) traduction du slogan.
- [ ] **Logos des partenaires 2026** : `assets/partenaires/` et
      `partenaires.yaml`. La section « Ils ont soutenu l'édition 2026 » ne
      s'affiche pas tant qu'il n'y en a aucun.
- [ ] **Intervenants 2027** : un fichier par personne dans `intervenants/`
      (affiché : « Intervenants annoncés prochainement »).
- [ ] **Programme 2027** : un fichier par session dans `programme/`
      (affiché : « Programme dévoilé prochainement »).

## 6. Fondatrice : `pages/fr/morelle-atin.yaml` et `pages/en/morelle-atin.yaml`

- [ ] **[À FAIRE VALIDER]** Chaque ligne de la page (parcours, ce que je
      fais aujourd'hui, expertises, interventions, certifications). Sur
      cette page, Morelle parle en « je ».
- [ ] **[À CONFIRMER]** *(facultatif)* La ligne sur Reelance (plateforme de
      freelances en montage vidéo). Retirer `[À CONFIRMER]` pour l'afficher,
      ou supprimer la ligne.
- [ ] **[À COMPLÉTER]** `interventions` : autres conférences et ateliers
      (date, titre, une phrase).
- [ ] **[À COMPLÉTER]** `certifications` : autres certifications.
- [ ] LinkedIn de Morelle : voir partie 2.

## 7. À propos : `pages/fr/a-propos.yaml` et `pages/en/a-propos.yaml`

- [ ] **[À FAIRE VALIDER]** Histoire, mission, valeurs et repères chiffrés
      (2022, 2 entités, 4 pôles, 100+ participants au SADIA 2026).

## 8. Guide data

- [ ] **[À COMPLÉTER]** `site/fr.yaml` et `site/en.yaml`, bloc `guide` →
      `points` : 3 à 5 points du sommaire du guide (« Ce que vous allez
      apprendre »). Le bloc ne s'affiche pas tant qu'ils manquent.
- [ ] **Couverture du guide** : `assets/guide/guide-couverture.jpg` (sinon,
      une couverture sobre est dessinée par le site).
- [ ] **Le PDF lui-même**, envoyé par Brevo (partie 1).
- [ ] **[À FAIRE VALIDER]** `pages/fr/guide-data.yaml` → `pourQui`.
- [ ] **[À FAIRE VALIDER]** (anglais) La page anglaise indique que le guide
      est en français : à confirmer, ou à changer s'il existe une version
      anglaise (`pages/en/guide-data.yaml` et `site/en.yaml`).

## 9. Contact

- [ ] **[À CONFIRMER]** `site/fr.yaml` et `site/en.yaml`, bloc
      `formulaires` → `budget` : fourchettes de budget en FCFA. Tant que la
      liste est vide, le champ « Budget » n'apparaît pas dans le formulaire.
- [ ] Adresse : voir partie 2.

## 10. Mentions légales : `pages/fr/mentions-legales.yaml` et `pages/en/mentions-legales.yaml`

- [ ] **[À COMPLÉTER]** Adresse du siège.
- [ ] **[À COMPLÉTER]** Numéro RCCM.
- [ ] **[À COMPLÉTER]** Numéro IFU.
- [ ] **[À FAIRE VALIDER]** Coordonnées de l'hébergeur (Hostinger) : à
      vérifier sur hostinger.com.
- [ ] **[À FAIRE VALIDER]** Le texte entier, idéalement relu par un juriste.

## 11. Confidentialité : `pages/fr/confidentialite.yaml` et `pages/en/confidentialite.yaml`

- [ ] **[À FAIRE VALIDER]** Le texte entier, idéalement relu par un juriste,
      en particulier la durée de conservation (« au plus trois ans après
      notre dernier échange ») et l'hébergement des données par Brevo dans
      l'Union européenne.
- [ ] Si Google Analytics ou le pixel Meta sont activés : vérifier que le
      paragraphe sur les cookies correspond.

## 12. Fichiers et visuels

- [ ] *(Facultatif)* Police **Satoshi** pour les titres :
      `assets/fonts/satoshi/Satoshi-Medium.woff2` et `Satoshi-Bold.woff2`.
      Sans elle, les titres utilisent DM Sans.
- [ ] *(Facultatif)* Versions **SVG ou haute définition** des logos DIMO Tech,
      DIMO Tech Academy et SADIA (`assets/logos/`), pour remplacer les
      fichiers actuels, qui sont en basse définition.
