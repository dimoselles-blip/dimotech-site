# Modifier le contenu du site

Tous les textes du site sont rangés dans des fichiers texte, dans le dossier
`src/content/`. Les photos et les logos sont dans le dossier `assets/`.
Pour changer le site, on modifie ces fichiers directement sur GitHub, depuis
le navigateur. Quelques minutes plus tard, le site en ligne est à jour.

Ce guide suppose que la mise en ligne automatique est en place (voir
`DEPLOIEMENT.md`).

## Sommaire

- [Modifier un fichier sur GitHub](#modifier-un-fichier-sur-github)
- [Les règles d'écriture](#les-règles-décriture)
- [Où se trouve chaque texte](#où-se-trouve-chaque-texte)
- [Changer les coordonnées et les réseaux sociaux](#changer-les-coordonnées-et-les-réseaux-sociaux)
- [Ajouter un logo partenaire ou client](#ajouter-un-logo-partenaire-ou-client)
- [Ajouter un intervenant du SADIA](#ajouter-un-intervenant-du-sadia)
- [Ajouter une session au programme du SADIA](#ajouter-une-session-au-programme-du-sadia)
- [Annoncer les dates du SADIA 2027](#annoncer-les-dates-du-sadia-2027)
- [Ajouter un événement](#ajouter-un-événement)
- [Remplacer ou ajouter une photo](#remplacer-ou-ajouter-une-photo)
- [Si quelque chose ne va pas](#si-quelque-chose-ne-va-pas)

---

## Modifier un fichier sur GitHub

1. Ouvrez https://github.com/dimoselles-blip/dimotech-site (vous êtes sur la
   branche `main`, c'est la bonne).
2. Cliquez sur les dossiers jusqu'au fichier, par exemple `src` →
   `content` → `reglages.yaml`.
3. Cliquez sur le **crayon** en haut à droite du fichier (**Edit this
   file**).
4. Modifiez le texte.
5. Cliquez sur **Commit changes…**. Écrivez en une ligne ce que vous avez
   changé (par exemple « Nouveau numéro de téléphone »), laissez **Commit
   directly to the main branch** coché, puis **Commit changes**.
6. Onglet **Actions** : la construction du site dure 2 à 4 minutes. Coche
   verte : le site est à jour. Croix rouge : voir
   [Si quelque chose ne va pas](#si-quelque-chose-ne-va-pas).

**Envoyer une image** (photo, logo) : ouvrez le dossier voulu (par exemple
`assets` → `partenaires`), puis **Add file → Upload files**, glissez le
fichier, et **Commit changes**.

**Créer un nouveau fichier de texte** : ouvrez le dossier, puis **Add file →
Create new file**. Tapez son nom (par exemple `prenom-nom.yaml`), collez le
contenu, puis **Commit changes**.

Astuce : chaque modification construit le site une fois. Pour plusieurs
changements liés, vous pouvez les faire à la suite : seul le dernier compte
pour le résultat final.

## Les règles d'écriture

Les fichiers de texte sont au format YAML. Il est simple, mais il faut
respecter quelques règles.

**1. Ne changez que ce qui est après les deux-points.**

```yaml
titre: L'IA au bureau
```

Ici, `titre:` est le nom du champ : ne le modifiez pas. `L'IA au bureau` est
le texte affiché : vous pouvez le changer.

**2. Gardez les espaces en début de ligne.** Le décalage indique quel texte
appartient à quel bloc. Utilisez la touche Espace, jamais la touche Tab.

```yaml
hero:
  titre: Un titre
  texte: Un texte
```

**3. Mettez le texte entre guillemets droits `"…"` s'il contient « : » suivi
d'une espace, ou s'il commence par un caractère spécial (`[`, `#`, `*`,
`-`, `"`).**

```yaml
texte: "Dates, lieu, programme : laissez-nous vos coordonnées."
```

Dans un texte entre guillemets, n'utilisez pas d'autres guillemets droits :
préférez les guillemets français « ».

**4. Les listes** : une ligne par élément, qui commence par un tiret et une
espace.

```yaml
points:
  - rédiger, résumer et relire plus vite ;
  - formuler des consignes claires.
```

**5. Les lignes qui commencent par `#` sont des notes.** Elles ne
s'affichent pas sur le site. Elles expliquent souvent quoi mettre dans le
champ juste en dessous.

**6. Écrivez normalement.** Le site ajoute tout seul l'apostrophe courbe
(l'IA → l’IA) et les espaces insécables avant `: ; ! ?` et dans les
guillemets « ».

**7. Français et anglais.** Chaque page a deux fichiers : un dans un dossier
`fr`, un dans un dossier `en`. Pensez à modifier les deux. Seul
`reglages.yaml` est commun aux deux langues.

**8. Les marqueurs entre crochets.**

| Marqueur | Ce qu'il fait |
|---|---|
| `[À COMPLÉTER]`, `[À CONFIRMER]`, `[À ANNONCER]` | Information manquante. Le bloc qui la contient **ne s'affiche pas**. Remplacez tout le texte, crochets compris, par la vraie information : le bloc apparaît. |
| `# [À FAIRE VALIDER]` (dans une note) | Le texte en dessous **est affiché**, mais il est à relire. Une fois validé, supprimez la note. |

La liste complète est dans `A-COMPLETER.md`.

## Où se trouve chaque texte

Tous les chemins commencent par `src/content/`.

| Page | Français | Anglais |
|---|---|---|
| Accueil | `pages/fr/accueil.yaml` | `pages/en/accueil.yaml` |
| Services (vue d'ensemble) | `pages/fr/services.yaml` | `pages/en/services.yaml` |
| Conseil data & IA | `services/fr/conseil-data-ia.yaml` | `services/en/conseil-data-ia.yaml` |
| Formation en entreprise | `services/fr/formation-entreprise.yaml` | `services/en/formation-entreprise.yaml` |
| Solutions numériques | `services/fr/solutions-numeriques.yaml` | `services/en/solutions-numeriques.yaml` |
| Communication digitale | `services/fr/communication-digitale.yaml` | `services/en/communication-digitale.yaml` |
| SADIA | `pages/fr/sadia.yaml` | `pages/en/sadia.yaml` |
| Fondatrice | `pages/fr/morelle-atin.yaml` | `pages/en/morelle-atin.yaml` |
| À propos | `pages/fr/a-propos.yaml` | `pages/en/a-propos.yaml` |
| Guide data | `pages/fr/guide-data.yaml` | `pages/en/guide-data.yaml` |
| Contact | `pages/fr/contact.yaml` | `pages/en/contact.yaml` |
| Merci (après un formulaire) | `pages/fr/merci.yaml` | `pages/en/merci.yaml` |
| Mentions légales | `pages/fr/mentions-legales.yaml` | `pages/en/mentions-legales.yaml` |
| Confidentialité | `pages/fr/confidentialite.yaml` | `pages/en/confidentialite.yaml` |
| Page introuvable (404) | `pages/fr/404.yaml` | `pages/en/404.yaml` |

Et pour ce qui revient sur toutes les pages :

| Quoi | Fichier |
|---|---|
| Menu, pied de page, bloc « guide gratuit », textes des formulaires (champs, messages d'erreur, sujets, budgets), bandeau cookies | `site/fr.yaml` et `site/en.yaml` |
| E-mail, téléphone, WhatsApp, adresse, réseaux sociaux, LinkedIn de Morelle, Google Analytics, pixel Meta | `reglages.yaml` (commun aux deux langues) |
| Textes alternatifs des photos (pour les personnes aveugles et Google) | `photos.yaml` |
| Logos partenaires et clients | `partenaires.yaml`, `clients.yaml` (voir plus bas) |
| Intervenants, programme, événements | un fichier par élément dans `intervenants/`, `programme/`, `evenements/` |

**Titre dans Google et image de partage.** En haut de chaque fichier de
page, le bloc `seo` contient le titre et la description qui s'affichent dans
Google. L'image qui apparaît quand on partage le lien (WhatsApp, LinkedIn…)
est fabriquée automatiquement à partir de ce titre : changer le titre met
aussi l'image à jour.

## Changer les coordonnées et les réseaux sociaux

Fichier `src/content/reglages.yaml`.

- **Téléphone** : changez `telephone` (tel qu'il s'affiche, avec des
  espaces), `telephoneLien` (le même, sans espaces) et `whatsapp`
  (`https://wa.me/` suivi du numéro sans « + » ni espaces).
- **Adresse** : `adresse`.
- **Réseaux sociaux** : dans `reseaux`, remplacez `"[À COMPLÉTER]"` par
  l'adresse complète du profil, entre guillemets
  (`"https://www.facebook.com/…"`). Tant qu'un lien n'est pas rempli, son
  icône ne s'affiche pas.
- **LinkedIn de Morelle** : `linkedinMorelle` (bouton de la page Fondatrice).
- **Google Analytics et pixel Meta** : bloc `mesure`. Dès qu'un identifiant
  est rempli, le bandeau cookies apparaît et l'outil se charge seulement après
  l'accord du visiteur (voir `BREVO.md`, « Mesure d'audience »).

## Ajouter un logo partenaire ou client

Les logos des partenaires s'affichent sur l'accueil, la page SADIA et la page
À propos. Ceux des clients sur l'accueil et la page À propos.

1. **Préparez le logo** : un PNG à fond transparent (ou un SVG), d'au moins
   400 pixels de large. Nommez le fichier en minuscules, sans espaces ni
   accents, avec des tirets : `bibliotheque-benin-excellence.png`. Ne
   modifiez pas le logo lui-même (couleurs, proportions).
2. **Envoyez-le** sur GitHub dans `assets/partenaires/` (ou
   `assets/clients/`) : **Add file → Upload files**.

Le logo s'affiche déjà, avec un nom tiré du nom du fichier. Pour donner le
nom exact, un lien et l'ordre d'affichage :

3. Ouvrez `src/content/partenaires.yaml` (ou `clients.yaml`) et cliquez sur
   le crayon.
4. Sous les lignes de notes (`#`), la liste vide s'écrit `[]`. Pour le
   premier logo, **remplacez `[]`** par :

   ```yaml
   - logo: bibliotheque-benin-excellence
     nom: Bibliothèque Bénin Excellence
     lien: https://exemple.bj
     ordre: 1
     editions: [2026]
   ```

   - `logo` : le nom du fichier, sans `.png` ;
   - `lien` : facultatif, laissez `""` s'il n'y en a pas ;
   - `ordre` : le plus petit s'affiche en premier ;
   - `editions` (partenaires seulement) : les années du SADIA soutenues.

5. Pour les logos suivants, ajoutez un bloc identique en dessous (chaque bloc
   commence par `- logo:`).

## Ajouter un intervenant du SADIA

Tant qu'aucun intervenant n'est publié, la page SADIA affiche
« Intervenants annoncés prochainement ».

1. **La photo** : carrée ou en portrait, nommée `prenom-nom.jpg`. Envoyez-la
   dans `assets/intervenants/` (**Add file → Upload files**).
2. **La fiche** : ouvrez `src/content/intervenants/exemple-intervenant.yaml`
   et copiez tout son contenu (bouton **Copy raw file**).
3. Revenez au dossier `src/content/intervenants/` → **Add file → Create new
   file**, nommez-le `prenom-nom.yaml` et collez.
4. Remplissez :

   ```yaml
   publie: true
   edition: 2027
   ordre: 1
   nom: Prénom Nom
   photo: prenom-nom
   fonction:
     fr: Directrice des données
     en: Head of Data
   organisation: Nom de l'organisation
   sujet:
     fr: Le sujet de son intervention
     en: Talk topic
   lien: "https://www.linkedin.com/in/…"
   ```

   - `publie: true` pour l'afficher (`false` pour le cacher sans le
     supprimer) ;
   - `ordre` : position dans la liste ;
   - `photo` : le nom du fichier, sans `.jpg` ;
   - `lien` : facultatif.

5. **Commit changes**.

Ne modifiez pas `exemple-intervenant.yaml` lui-même : il sert de modèle, et
il reste caché (`publie: false`).

## Ajouter une session au programme du SADIA

Même principe, avec le modèle `src/content/programme/exemple-session.yaml`.
Un fichier par session, par exemple `2027-08-26-ouverture.yaml` :

```yaml
publie: true
edition: 2027
jour: 2027-08-26
heure: "09:00"
titre:
  fr: Ouverture du sommet
  en: Opening session
description:
  fr: Une phrase pour décrire la session.
  en: One sentence describing the session.
intervenants: ["Prénom Nom"]
```

- `jour` : au format année-mois-jour ;
- `heure` : entre guillemets ;
- `intervenants` : les noms écrits exactement comme dans leur fiche,
  séparés par des virgules. Laissez `[]` s'il n'y en a pas.

Les sessions sont classées automatiquement par jour et par heure.

## Annoncer les dates du SADIA 2027

1. `src/content/pages/fr/sadia.yaml` :
   - `edition` (en haut, dans `hero`) : remplacez
     `"[À ANNONCER : dates et lieu du SADIA 2027]"` par le texte affiché,
     par exemple `26–28 août 2027 — Cotonou` ;
   - bloc `prochaineEdition` : remplissez `debut` et `fin` (format
     `2027-08-26`), `lieu` et `ville`. Google reçoit alors les informations
     de l'événement.
2. `src/content/pages/fr/accueil.yaml`, bloc `sadia` : `prochaineEdition`.
3. Même chose dans les fichiers `en`.

## Ajouter un événement

Les événements à venir s'affichent sur l'accueil, dans « Agenda ». Un
fichier par événement dans `src/content/evenements/`, nommé
`AAAA-MM-JJ-nom-court.yaml`. Le fichier `2027-01-28-ai-after-work.yaml`
sert d'exemple :

```yaml
publie: true
date: 2027-01-28
heure: "18:30"
titre:
  fr: AI After-Work
  en: AI After-Work
description:
  fr: Une phrase pour présenter l'événement.
  en: One sentence about the event.
lieu:
  fr: Cotonou
  en: Cotonou, Benin
lien: ""
```

- `lien` : facultatif (page d'inscription, par exemple) ;
- un événement passé disparaît tout seul de l'accueil (le site est
  reconstruit chaque lundi matin, et à chaque modification).

## Remplacer ou ajouter une photo

Le site prépare lui-même les versions légères de chaque photo (formats
modernes, tailles pour téléphone et ordinateur). Envoyez la photo d'origine,
en JPG, de 2 000 pixels de large environ (moins de 20 Mo).

**Remplacer une photo** : envoyez dans `assets/photos/` une photo qui porte
**exactement le même nom** que l'ancienne (par exemple
`morelle-atin-portrait.jpg`). GitHub remplace l'ancienne.

**Ajouter une photo du SADIA 2026 à la galerie** :

1. Nommez-la `sadia-2026-` suivi de quelques mots, par exemple
   `sadia-2026-atelier-etudiants.jpg`, et envoyez-la dans `assets/photos/`.
   Elle s'ajoute à la fin de la galerie.
2. Ajoutez sa description dans `src/content/photos.yaml`, sur le modèle des
   autres :

   ```yaml
   - fichier: sadia-2026-atelier-etudiants
     alt:
       fr: Des étudiants travaillent en atelier au SADIA 2026
       en: Students in a workshop at SADIA 2026
   ```

   Décrivez ce qu'on voit, en une phrase courte.

**Couverture du guide** : `assets/guide/guide-couverture.jpg`. Tant qu'elle
n'est pas là, une couverture sobre est dessinée par le site.

À respecter :

- **Photos du SADIA 2026** : la signature du photographe
  (@emmanueldiazwinsou) est en bas à gauche. Ne recadrez jamais le bas ni la
  gauche de ces photos.
- **Seulement de vraies photos** : pas d'images générées par une IA ni
  d'images de banque d'images génériques.

## Si quelque chose ne va pas

**Une croix rouge dans l'onglet Actions.** Pas d'inquiétude : tant que la
construction échoue, le site en ligne garde sa version précédente.

1. Ouvrez la ligne en rouge, puis l'étape en rouge (souvent « Vérifier le
   code et les contenus »).
2. Le message donne le nom du fichier, et souvent la ligne. Les causes les
   plus fréquentes :
   - un décalage en début de ligne qui a changé (règle 2) ;
   - un texte avec « : » sans guillemets (règle 3) ;
   - un guillemet ouvert mais pas fermé ;
   - dans `partenaires.yaml` ou `clients.yaml`, le `[]` laissé en plus des
     logos ;
   - une date mal écrite (format `2027-08-26`).
3. Corrigez le fichier : une nouvelle construction démarre toute seule.

**Revenir à la version d'avant.** Ouvrez le fichier sur GitHub → bouton
**History** (en haut à droite) : vous voyez toutes ses versions. Ouvrez la
précédente, copiez son contenu, puis remplacez le contenu actuel avec le
crayon.

**Un bloc a disparu du site.** Le texte contient sans doute encore un
marqueur `[À COMPLÉTER]`, `[À CONFIRMER]` ou `[À ANNONCER]` : retirez-le
(règle 8).
