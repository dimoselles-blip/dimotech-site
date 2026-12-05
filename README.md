# dimotech.fr

Site officiel de DIMO Tech : conseil data & IA, formation en entreprise,
solutions numériques, communication digitale, et le sommet SADIA.

Site statique construit avec [Astro](https://astro.build), bilingue
(français par défaut, anglais sous `/en/`).

## Lancer le projet

Il faut Node.js 22.23 ou plus récent.

```bash
npm install        # une seule fois
npm run dev        # aperçu en direct sur http://localhost:4321
npm run build      # construit le site dans dist/
npm run preview    # affiche le site construit
npm run check      # vérifie les types et les fichiers de contenu
```

## Où sont les choses

| Dossier | Contenu |
|---|---|
| `src/content/` | Tous les textes du site (fichiers YAML, FR et EN) |
| `assets/` | Logos, photos, logos partenaires et clients, couverture du guide, police Satoshi |
| `src/components/` | Les blocs de page (en-tête, sections, formulaires) |
| `src/views/` | La composition de chaque page, partagée entre FR et EN |
| `src/pages/` | Les adresses du site (une ligne par page et par langue) |
| `src/styles/global.css` | Le système de design : couleurs, typographies, boutons, champs |
| `public/api/` | Le script PHP qui reçoit les formulaires et les envoie à Brevo (voir `BREVO.md`) |
| `public/.htaccess` | Réglages du serveur : HTTPS, redirections, sécurité, cache |
| `.github/workflows/` | Construction et publication automatiques |

## Fichiers attendus dans `assets/`

Chaque image est détectée automatiquement : tant qu'un fichier manque, le
bloc qui l'utilise ne s'affiche pas (jamais d'image cassée).

✓ = fichier déjà présent dans le dépôt.

| Fichier | Usage |
|---|---|
| `assets/logos/dimotech-logo.png` ✓ | Logo de l'en-tête et du pied de page |
| `assets/logos/dimotech-academy-logo.png` ✓ | Bloc Academy |
| `assets/logos/sadia-logo.png` ✓ / `sadia-logo-blanc.png` ✓ | Sections SADIA (version blanche sur fond sombre) |
| `assets/photos/sadia-2026-*.jpg` ✓ | Photos du SADIA 2026 ; textes alternatifs dans `src/content/photos.yaml` |
| `assets/photos/morelle-atin-portrait.jpg` ✓ | Portrait de la fondatrice |
| `assets/partenaires/*.png` | Logos des partenaires (PNG transparent ou SVG) |
| `assets/clients/*.png` | Logos des clients |
| `assets/intervenants/*.jpg` | Photos des intervenants du SADIA |
| `assets/guide/debuter-en-data-analyse.pdf` | Le guide gratuit (facultatif ici : il est envoyé par Brevo, voir `BREVO.md`) |
| `assets/guide/guide-couverture.jpg` | Couverture du guide (sinon couverture dessinée en CSS) |
| `assets/fonts/satoshi/Satoshi-Medium.woff2` et `Satoshi-Bold.woff2` | Police des titres (sinon DM Sans) |

## Documentation

| Fichier | Pour quoi faire |
|---|---|
| `MODIFIER-LE-CONTENU.md` | Changer un texte, ajouter un logo partenaire, un intervenant du SADIA ou un événement, remplacer une photo |
| `DEPLOIEMENT.md` | Mettre le site en ligne sur Hostinger, le site de test, la bascule de dimotech.fr, les redirections, la solution de secours |
| `BREVO.md` | Relier les formulaires à Brevo (listes, attributs, clé API, mode test, envoi automatique du guide) et la mesure d'audience |
| `A-COMPLETER.md` | Tout ce qui manque ou reste à relire, page par page |

## Mise en ligne

À chaque modification de `main`, l'action GitHub
`.github/workflows/deploy.yml` vérifie et construit le site, puis publie
`dist/` sur la branche `deploy`, que Hostinger récupère (voir
`DEPLOIEMENT.md`). La clé Brevo (`public/api/config.php`) n'est jamais dans
Git : on la crée à la main sur le serveur, à partir de `config.example.php`.
