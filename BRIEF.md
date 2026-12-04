# BRIEF : nouveau site dimotech.fr

> Pour Claude Code. Lis ce brief en entier avant d'écrire la moindre ligne de code. Les logos et les photos sont dans `assets/`. Lis aussi `assets/README.md`, qui décrit chaque fichier et donne les textes alternatifs.

---

## 1. Ta mission

Tu es directeur artistique, rédacteur web et développeur front-end senior, tout à la fois. Tu construis de zéro le site officiel de **DIMO Tech** (dimotech.fr). Il remplace le site actuel, fait avec l'outil IA de Hostinger.

Le niveau attendu est celui d'un studio de design haut de gamme. Le site doit inspirer confiance à un directeur général, à un partenaire institutionnel ou à un sponsor, et donner l'image d'une vraie entreprise tech spécialisée en data et en IA. **Il ne doit surtout pas ressembler à un site généré par une IA** : c'est la règle la plus importante (voir section 7).

Le site a trois objectifs, par ordre de priorité :
1. **Récupérer des contacts qualifiés** (guide gratuit, demandes de devis) pour alimenter les campagnes newsletter et marketing de Morelle dans Brevo.
2. **Présenter les 4 services de DIMO Tech** aux entreprises.
3. **Montrer tout l'écosystème** : la fondatrice (Morelle ATIN) et le sommet SADIA, avec des renvois vers l'Academy (academy.dimotech.fr).

---

## 2. Qui est DIMO Tech

- **DIMO Group SARL**, à Cotonou (Bénin). Il regroupe deux entités complémentaires, créées en 2022 :
  - **DIMO Tech** : services numériques, data et IA pour les entreprises. C'est le sujet principal de ce site.
  - **DIMO Tech Academy** : l'organisme de formation, présenté comme la première académie hybride Data & IA du Bénin, à Akpakpa. Elle a sa propre plateforme : **https://academy.dimotech.fr**.
- **SADIA** (Sommet Africain de la Data et de l'Intelligence Artificielle) est organisé par DIMO Tech. Il n'a pas de site propre : il vit sur celui-ci.
- Fondatrice et directrice : **Morelle ATIN**, « Ingénieur Télécoms et TIC, Consultante Data/IA ». Reprends cette formulation telle quelle.
- Marché : le Bénin et l'Afrique francophone. La plupart des visiteurs viennent d'un téléphone Android, parfois avec une 4G faible.
- Contacts :
  - e-mail : `contact@dimotech.fr`
  - téléphone (appels et WhatsApp) : `+229 01 43 37 36 86`, lien WhatsApp `https://wa.me/2290143373686`
  - adresse : `[À COMPLÉTER]`
- Réseaux sociaux : DIMO Tech (Facebook, TikTok), DIMO Tech Academy (LinkedIn, TikTok), SADIA (Facebook, LinkedIn, TikTok), Morelle ATIN (LinkedIn, TikTok). Les URL sont `[À COMPLÉTER]`.

---

## 3. Publics visés

1. Dirigeants et managers de PME ou de grandes entreprises : la cible n°1 des services.
2. Institutions, ONG, sponsors et partenaires : ils viennent chercher de la crédibilité, en particulier sur SADIA.
3. Étudiants et jeunes actifs qui veulent se lancer dans la data : le guide gratuit les amène ensuite vers l'Academy.
4. Organisateurs d'événements qui veulent inviter Morelle à intervenir.

---

## 4. Arborescence

Le site est **bilingue**. Le français est la langue par défaut (sans préfixe), l'anglais est sous `/en/`. Chaque page existe dans les deux langues, avec des adresses traduites. Le sélecteur FR/EN mène à la page équivalente, pas à l'accueil.

| Page | FR | EN |
|---|---|---|
| Accueil | `/` | `/en/` |
| Services (vue d'ensemble) | `/services/` | `/en/services/` |
| Conseil data & IA | `/services/conseil-data-ia/` | `/en/services/data-ai-consulting/` |
| Formation en entreprise | `/services/formation-entreprise/` | `/en/services/corporate-training/` |
| Solutions numériques | `/services/solutions-numeriques/` | `/en/services/digital-solutions/` |
| Communication digitale | `/services/communication-digitale/` | `/en/services/digital-communication/` |
| SADIA | `/sadia/` | `/en/sadia/` |
| Fondatrice | `/morelle-atin/` | `/en/morelle-atin/` |
| À propos | `/a-propos/` | `/en/about/` |
| Guide gratuit | `/guide-data/` | `/en/data-guide/` |
| Contact | `/contact/` | `/en/contact/` |
| Merci | `/merci/` | `/en/thank-you/` |
| Mentions légales, Confidentialité, 404 | … | … |

**Menu principal** : Services · SADIA · Academy ↗ · Fondatrice · À propos · Contact, puis un bouton « Guide gratuit » et le sélecteur FR/EN. Sur mobile, le menu s'ouvre en plein écran et reste propre.

**Règle Academy** : l'Academy n'a pas de page sur ce site. On en parle brièvement (un bloc sur l'accueil, une mention dans À propos et une sur la page Formation en entreprise pour les particuliers). Chaque mention renvoie vers `https://academy.dimotech.fr`, avec une petite flèche ↗. Ne recopie jamais le catalogue de formations ici.

---

## 5. Contenu, page par page

N'invente aucun fait : pas de chiffre, de client, de témoignage, de nom d'intervenant, de date ni de prix qui ne figure pas dans ce brief. Quand une info manque, mets `[À COMPLÉTER : …]` dans les fichiers de contenu, et fais en sorte que le composant concerné **ne s'affiche pas** tant que la donnée est vide. Un visiteur ne doit jamais voir de placeholder.

### 5.1 Accueil

1. **Hero** : titre, sous-titre, deux boutons (« Recevoir le guide gratuit », « Parler de votre projet »), et le motif réseau animé en fond (voir 6.4).
   - Titre de départ (Morelle l'a validé dans la maquette) : **« Vos données ont des réponses. On vous aide à les trouver. »**
   - EN : « Your data has answers. We help you find them. »
   - Au-dessus du titre, une petite étiquette en police mono : `CONSEIL · FORMATION · SOLUTIONS · COMMUNICATION`
2. **Bandeau de preuves** : quelques chiffres réels (SADIA 2026 : plus de 100 participants et une dizaine de partenaires ; DIMO Tech depuis 2022 ; 4 pôles d'expertise), puis un défilé lent de logos partenaires et clients (en gris, en couleur au survol), à partir de `assets/partenaires/` et `assets/clients/`.
3. **Services** : les 4 services en liste éditoriale numérotée 01 à 04 (voir 7.4), chacun avec une phrase et un lien vers sa page.
4. **Notre façon de travailler** : 4 étapes (diagnostic, plan d'action, mise en place, suivi). Appel à l'action : « Réserver un diagnostic gratuit » `[durée à confirmer]`.
5. **Offre phare « L'IA au bureau »** : une formation d'une journée pour les équipes. Lien vers la page Formation en entreprise.
6. **Academy** (court) : 2 ou 3 lignes sur DIMO Tech Academy, son logo et un bouton « Découvrir l'Academy ↗ ». Slogan de l'Academy : « Apprendre aujourd'hui, construire demain. »
7. **SADIA** : une grande photo, le logo blanc, « Prochaine édition : `[À ANNONCER]` » et un lien vers `/sadia/`.
8. **Fondatrice** : son portrait, une courte citation de Morelle `[À FAIRE VALIDER]` et un lien vers `/morelle-atin/`.
9. **Prochains événements** (si la liste est vide, la section disparaît). Exemple possible : un « AI After-Work » le jeudi 28 janvier 2027 `[À CONFIRMER]`.
10. **Bloc guide gratuit** : le formulaire complet (voir 10.1).
11. **Pied de page** : logos, navigation, contacts, réseaux sociaux, inscription à la newsletter (e-mail seul), mentions légales, crédit photo « Photos SADIA 2026 : @emmanueldiazwinsou ».

### 5.2 Les 4 pages Services

Chaque page suit la même structure :
1. Un hero qui part du **problème du client**, pas de la technologie.
2. Ce que DIMO Tech fait concrètement : les livrables.
3. Comment ça se passe : 3 ou 4 étapes.
4. Pour qui.
5. Des exemples ou références (`[À COMPLÉTER]` : Morelle fournit ses références clients).
6. Une FAQ de 3 à 5 questions.
7. Un appel à l'action vers le formulaire de contact, avec le service déjà sélectionné.

- **Conseil data & IA** : diagnostic data et IA, tableaux de bord (Power BI, Looker Studio), automatisation des tâches répétitives et agents IA, feuille de route IA.
  - Angle d'écriture : « Vos chiffres sont partout : dans Excel, dans WhatsApp, dans la tête de vos équipes. On les rassemble et on les rend lisibles, pour vous aider à décider. »
- **Formation en entreprise** :
  - L'offre phare « L'IA au bureau » : une journée pour que les équipes utilisent l'IA correctement dans leur travail quotidien.
  - Ce qui peut être inclus `[À CONFIRMER]` : diagnostic IA d'1 h avec la direction et feuille de route IA, charte d'utilisation de l'IA, bibliothèque de 100 consignes par service, séance de questions en ligne un mois après.
  - Il y a aussi des formations sur mesure (data, Power BI, IA, agents IA).
  - **N'affiche pas de prix** : écris « sur devis », sauf si Morelle donne des prix.
  - Un encadré renvoie les particuliers vers l'Academy ↗.
- **Solutions numériques** : sites web, applications de gestion (stock, ventes, sur le principe d'un ERP), téléphonie VoIP couplée à un CRM pour la relation client, hébergement, noms de domaine et e-mails professionnels.
- **Communication digitale** : stratégie et gestion des réseaux sociaux, design graphique, vidéo et motion design, campagnes marketing.

La page `/services/` présente les 4 pôles et explique comment ils se complètent.

### 5.3 SADIA : page événement complète

La page SADIA garde le thème sombre du site, avec les couleurs du sommet en accent : marine `#003D91` et or `#FDAD00`. Utilise le logo blanc `sadia-logo-blanc.png`.

1. **Hero** : logo, nom complet, slogan « L'Afrique innove. L'Afrique se connecte. L'Afrique construit son avenir. », dates et lieu de la prochaine édition `[À ANNONCER]`, et deux boutons : « Être informé de l'édition 2027 » et « Devenir partenaire ».
2. **Le sommet en quelques mots** : pourquoi SADIA existe et à qui il s'adresse `[À FAIRE VALIDER par Morelle]`.
3. **Édition 2026 en chiffres** : 27, 28 et 29 août 2026, à la Bibliothèque Bénin Excellence de Godomey, plus de 100 participants, une dizaine de partenaires, et une soirée de gala le 29 août 2026.
4. **Galerie photo** : grille éditoriale avec visionneuse plein écran accessible au clavier, à partir des photos `sadia-2026-*`.
5. **Le gala** : un bloc dédié avec les photos `sadia-2026-gala-*`.
6. **Programme de l'édition 2027** : une collection de données ; tant qu'elle est vide, affiche « Programme dévoilé prochainement ».
7. **Intervenants** : une collection (photo, nom, fonction, organisation, sujet) ; même règle quand elle est vide.
8. **Partenaires 2026** : les logos de `assets/partenaires/`.
9. **Devenir partenaire** : niveaux de partenariat `[À COMPLÉTER]` et formulaire (voir 10.3).
10. **Inscription / liste d'attente 2027** : formulaire (voir 10.3).
11. **FAQ.**
12. La mention « Organisé par DIMO Tech », avec le logo.

### 5.4 Fondatrice : Morelle ATIN

Écris cette page **à la première personne** (« je »), sur un ton chaleureux et direct. Morelle validera chaque ligne : marque le texte biographique `[À FAIRE VALIDER]`.

- **Hero** : portrait (`assets/photos/morelle-atin-portrait.jpg`), nom, titre « Ingénieur Télécoms et TIC · Consultante Data & IA · Fondatrice de DIMO Group ».
- **Parcours** (frise chronologique) :
  - Master en ingénierie des télécommunications.
  - Environ 8 ans dans les télécoms, sur la configuration et la mise en service de réseaux.
  - Passage à la data et à l'IA.
  - 2022 : création de DIMO Tech et de DIMO Tech Academy.
  - 2026 : organisation du premier SADIA.
- **Aujourd'hui** :
  - Elle dirige DIMO Group et pilote le comité d'organisation du SADIA.
  - Elle est formatrice et consultante.
  - Elle est membre d'Internet Society Bénin depuis 2018.
  - `[OPTIONNEL, À CONFIRMER]` Elle a fondé Reelance, une plateforme de freelances en montage vidéo pour l'Afrique francophone.
- **Interventions** :
  - SADIA 2026.
  - BPIF, le 30 octobre 2026 : modération du panel « Pourquoi garder le trafic local ? Performance, coûts et résilience de l'Internet béninois ».
  - `[À COMPLÉTER : autres conférences et ateliers]`.
- **Certifications** : certificat Internet Society 2026, formation de formateurs en réseaux communautaires sans fil, plus `[À COMPLÉTER]`.
- **Inviter Morelle** : un bouton vers le formulaire de contact, avec le sujet « Intervention / conférence » déjà sélectionné.
- Un lien vers son LinkedIn.
- Données structurées JSON-LD `Person`.

### 5.5 À propos

- L'histoire de DIMO Group, la mission, et les deux entités (DIMO Tech et DIMO Tech Academy ↗).
- 3 ou 4 valeurs, formulées concrètement `[À FAIRE VALIDER]`. Une piste : la place des femmes dans la tech, qui compte pour Morelle.
- Les chiffres clés, les partenaires, et un lien vers la page Fondatrice.

### 5.6 Guide gratuit

Une landing page pour le guide PDF « **Débuter en Data Analyse** ». Elle contient :
- une couverture du guide (fichier fourni par Morelle, ou une couverture sobre en CSS en attendant) ;
- ce que le lecteur va apprendre (`[À COMPLÉTER : 3 à 5 points du sommaire]`) ;
- à qui le guide s'adresse ;
- le formulaire 10.1, sans aucune autre distraction sur la page.

### 5.7 Contact

- Le formulaire 10.2.
- Les contacts directs : WhatsApp, téléphone, e-mail.
- L'adresse `[À COMPLÉTER]`.
- Pas de carte Google Maps intégrée, sauf si l'adresse est fournie (charge-la alors seulement au clic).

### 5.8 Merci, mentions légales, confidentialité, 404

- La page **Merci** confirme l'envoi et dit quoi faire ensuite (« Le guide arrive dans votre boîte mail, pensez à vérifier les spams »), avec 2 liens utiles.
- La politique de **confidentialité** explique l'usage des données (Brevo, finalités, droits, contact) dans le cadre de la loi béninoise (Code du numérique, APDP).
- La page **404** est soignée et cohérente avec le reste du site.

---

## 6. Direction artistique : « sombre high-tech » (validée par Morelle)

### 6.1 Couleurs (variables CSS)

```css
--ink-950: #050B16;   /* fond le plus profond, pied de page */
--ink-900: #08111F;   /* fond principal */
--ink-800: #0E1A2E;   /* surfaces, cartes */
--ink-700: #16243C;   /* surfaces en relief, survols */
--line:    #1E2D47;   /* filets et bordures 1px */
--text:    #EEF2F8;   /* texte principal */
--text-2:  #A3B0C6;   /* texte secondaire */
--text-3:  #6F7D96;   /* légendes, métadonnées */

--blue:      #0079FF; /* bleu officiel DIMO : aplats, éléments graphiques */
--blue-btn:  #0A6CF0; /* fond des boutons principaux, texte blanc (contraste AA) */
--blue-300:  #4C9BFF; /* liens et texte bleu sur fond sombre */
--orange:    #E9573C; /* orange officiel DIMO : accent RARE (points, soulignés, chiffres clés) */
--orange-300:#FF7A52;

--sadia-navy: #003D91; /* réservés à la page SADIA */
--sadia-gold: #FDAD00;
```

L'orange doit rester rare, comme une signature. Ne l'utilise jamais pour de grands aplats.

### 6.2 Typographie (fichiers auto-hébergés en woff2, sous-ensemble latin)

- **Titres** : Satoshi (Fontshare, usage commercial gratuit), en 500 ou 700. Grandes tailles fluides avec `clamp()`, interlignage serré (1.05 à 1.15), approche légèrement négative.
- **Texte** : Inter, 400 et 500, en 17 à 18 px sur desktop et 16 px sur mobile, avec un interlignage de 1.6.
- **Étiquettes, numéros de section, chiffres, légendes** : JetBrains Mono, en petites capitales espacées. C'est ce qui donne la touche « data ».

### 6.3 Mise en page

- Grille sur 12 colonnes, marges généreuses, beaucoup d'espace vide.
- Des compositions asymétriques et éditoriales, à l'image d'un magazine ou d'un rapport annuel.
- Les sections commencent par une étiquette mono : `01 — SERVICES`.
- Les séparations se font avec des filets fins de 1px en `--line`, pas avec des cartes à ombre portée.
- Les coins sont droits ou à peine arrondis (4 px maximum).
- Les photos ont une teinte cohérente et légère (ne dénature pas les visages). Une légende mono discrète en dessous, par exemple : `SADIA 2026 — GODOMEY`.

### 6.4 Signature graphique

Elle s'inspire des deux logos : le réseau de points reliés sur l'Afrique (SADIA) et les lignes de données terminées par des points orange (DIMO).
- **Hero** : un réseau de points et de lignes très fines, à faible opacité, dessiné en canvas. Les points bougent lentement. Sur desktop, ils réagissent un peu au curseur. Sur mobile ou avec `prefers-reduced-motion`, l'image est fixe (SVG).
- **Séparateurs** : une ligne fine qui se termine par un petit point orange.
- **Fond de certaines sections** : une grille très légère (lignes à 4 % d'opacité).

---

## 7. Règle n°1 : le site ne doit pas avoir l'air fait par une IA

**Interdit :**
- dégradés violets, roses ou arc-en-ciel, néons, halos lumineux autour des boutons, effet verre dépoli (glassmorphism) partout, taches floues en arrière-plan ;
- images générées par IA (robots, cerveaux lumineux, hologrammes, personnes inventées). Les affiches actuelles de l'Academy en font partie : ne les utilise pas ;
- emojis. Utilise une seule famille d'icônes fines (Lucide ou Phosphor, trait de 1.5 px), et avec parcimonie ;
- grilles de 3 cartes identiques (icône + titre + texte) répétées d'une section à l'autre. Varie les mises en page : listes numérotées, image et texte côte à côte, bandeau de chiffres, citation en grand, frise ;
- effet machine à écrire, compteurs animés partout, animation sur chaque élément ;
- faux témoignages, faux chiffres, faux logos, « Lorem ipsum » ;
- bulle de chatbot gadget. Un bouton WhatsApp discret, qui apparaît après un peu de défilement, est en revanche bienvenu.

**Mots et tournures interdits dans les textes :**
- FR : « révolutionner », « à l'ère de », « dans un monde en constante évolution », « libérez le potentiel », « de pointe », « innovant » à répétition, « synergie », « booster », « propulser », « plongez », « embarquez », « n'hésitez pas à », « solutions sur mesure » en boucle.
- EN : « unlock », « empower », « cutting-edge », « seamless », « leverage », « revolutionize », « in today's fast-paced world ».

**Ce qui fait « studio pro » :**
- de vraies photos ;
- une typographie forte et une hiérarchie nette ;
- des détails soignés : états de survol, focus visible, alignements parfaits, micro-textes utiles ;
- un rythme visuel qui change d'une section à l'autre ;
- des textes précis et concrets.

---

## 8. Rédaction

- Écris en **français naturel**, comme une personne qui parle à un client, pas comme une machine. Fais des phrases courtes et parle des problèmes concrets des entreprises d'ici : factures, stocks, ventes, équipes qui perdent du temps, données éparpillées dans Excel et WhatsApp, Mobile Money.
- Utilise le **vouvoiement** sur tout le site, sauf sur la page Fondatrice, où Morelle parle en « je ».
- Chaque section répond à trois questions : de quoi s'agit-il, pour qui, quel résultat ?
- Les boutons commencent par un verbe : « Recevoir le guide », « Parler de votre projet », « Réserver un diagnostic ».
- La version **anglaise est adaptée, pas traduite mot à mot**. Elle doit être aussi naturelle que le français.
- Tous les textes sont rangés dans des fichiers de contenu (FR et EN), jamais écrits en dur dans les composants.

---

## 9. Animations

Le mouvement doit être soigné et sobre, et toujours avoir une raison d'être.
- Les titres apparaissent ligne par ligne (masque et glissement léger).
- Les images se dévoilent par `clip-path` à l'entrée dans l'écran.
- Les filets se dessinent.
- Les chiffres clés comptent une seule fois, uniquement dans le bandeau de preuves.
- Les boutons et liens ont des transitions fines au survol. Les logos passent du gris à la couleur.
- Outils : GSAP + ScrollTrigger (et SplitText si utile), chargés seulement sur les pages qui en ont besoin.
- **Pas de défilement détourné** (pas de « smooth scroll » qui ralentit les téléphones d'entrée de gamme).
- Avec `prefers-reduced-motion: reduce`, toutes les animations sont désactivées et le contenu est visible tout de suite.
- Vise 60 images/seconde : anime seulement `transform` et `opacity`.

---

## 10. Formulaires et Brevo

Morelle utilise **Brevo (offre gratuite)** pour ses newsletters. Tous les formulaires envoient les contacts dans Brevo, dans des listes séparées et avec des attributs, pour qu'elle puisse cibler ses campagnes.

**Architecture** : le site est statique. Un petit script PHP sur l'hébergement Hostinger (`public/api/form.php`) reçoit les formulaires. Il :
- valide les champs côté serveur ;
- filtre le spam (champ piège invisible, délai minimum de remplissage, limite simple par IP) ;
- crée ou met à jour le contact dans Brevo (API v3, `POST /v3/contacts`, avec `updateEnabled: true`, les `listIds` et les attributs) ;
- pour les formulaires de contact et de partenariat, envoie aussi une notification à `contact@dimotech.fr` (API transactionnelle de Brevo) ;
- redirige vers `/merci/` (ou `/en/thank-you/`).

La clé API reste sur le serveur : elle est dans `public/api/config.php`, exclu de Git. Fournis un `config.example.php`. Les formulaires fonctionnent **même sans JavaScript** (POST classique). Avec JS, l'envoi se fait sans recharger la page, avec des messages d'erreur clairs à côté des champs.

### 10.1 Guide gratuit (le formulaire principal)

- Champs :
  - prénom ;
  - e-mail ;
  - WhatsApp (facultatif) ;
  - profil : Étudiant·e / Professionnel·le / Entrepreneur·e / Entreprise ;
  - objectif, en deux choix bien visibles : « **Me lancer dans la data** » / « **Mieux utiliser l'IA au quotidien** » ;
  - case de consentement.
- Dans Brevo : liste « Guide data », attributs `OBJECTIF` (DATA ou IA), `PROFIL`, `SOURCE` (la page d'origine) et `LANGUE`.
- Tout le monde reçoit le guide « Débuter en Data Analyse » par e-mail, via une automatisation Brevo : explique dans la doc comment la créer. Le choix DATA ou IA sert à envoyer ensuite des contenus ciblés.
- Ce formulaire apparaît sur l'accueil (bloc 10), sur `/guide-data/` et, en version courte, en fin des pages Services.

### 10.2 Contact / devis

- Champs : nom, entreprise, fonction, e-mail, téléphone/WhatsApp, sujet, message, consentement. Le budget est facultatif : fourchettes en FCFA `[À CONFIRMER]`.
- Valeurs possibles du sujet : les 4 services, « Intervention / conférence de Morelle », « SADIA », « Autre ». Le sujet peut être prérempli par l'URL (`?sujet=formation`).
- Dans Brevo : liste « Prospects entreprises », plus la notification e-mail.

### 10.3 SADIA

- **Liste d'attente 2027** : prénom, nom, e-mail, organisation, profil. Liste « SADIA 2027 ».
- **Devenir partenaire** : organisation, contact, e-mail, téléphone, niveau envisagé, message. Liste « Partenaires SADIA », plus la notification.

### 10.4 Newsletter (pied de page)

E-mail et consentement seulement. Liste « Newsletter ».

Les identifiants de listes Brevo sont `[À COMPLÉTER]` dans `config.php`. Écris dans la doc comment créer les listes et les attributs dans Brevo, et rappelle d'authentifier le domaine dimotech.fr dans Brevo (SPF, DKIM, DMARC) pour que les e-mails n'arrivent pas en spam.

**Mesure d'audience** : prévois GA4 et le pixel Meta. Ils ne se chargent qu'après consentement, via un bandeau cookies léger et sobre, et restent inactifs tant que leurs identifiants sont vides.

---

## 11. Technique

- **Astro** (dernière version stable), TypeScript strict, génération statique. Pas de framework UI : des composants Astro, et des îlots JS seulement là où c'est nécessaire.
- **CSS** sur mesure avec des variables. Pas de kit d'interface tout fait.
- **i18n** avec le routage intégré d'Astro (FR par défaut sans préfixe, EN sous `/en/`), des balises `hreflang` et des canonicals.
- **Contenus** dans des Content Collections, en FR et en EN : services, événements, intervenants, partenaires, clients, frise de parcours, FAQ. Morelle doit pouvoir ajouter un intervenant ou un logo en modifiant un seul fichier.
- **Images** via `astro:assets` : AVIF et WebP, `srcset`, chargement différé sauf pour l'image du hero, dimensions explicites.
- **SEO** :
  - un titre et une description par page et par langue ;
  - Open Graph et Twitter cards, avec des images OG 1200×630 aux couleurs de la marque, générées au build ;
  - un sitemap et un `robots.txt` ;
  - du JSON-LD `Organization` (DIMO Tech), `Person` (Morelle ATIN), `Event` (SADIA, dès que les dates sont connues) et `BreadcrumbList`.
- **Accessibilité** WCAG 2.2 AA :
  - contrastes vérifiés sur fond sombre ;
  - focus visible ;
  - lien d'évitement ;
  - menu utilisable au clavier ;
  - textes alternatifs (voir `assets/README.md`) ;
  - formulaires avec labels et erreurs annoncées.
- **Performance** (cible mobile 4G) :
  - Lighthouse mobile ≥ 90 en performance et ≥ 95 dans les autres catégories ;
  - LCP < 2,5 s ;
  - CLS < 0,05 ;
  - moins de 120 Ko de JS compressé sur l'accueil ;
  - polices préchargées.
- **`.htaccess`** (Apache, Hostinger) :
  - HTTPS forcé ;
  - une seule version du domaine (`dimotech.fr` sans www) ;
  - cache long et immuable pour `/_astro/` ;
  - compression ;
  - en-têtes de sécurité, dont une CSP compatible avec GSAP, Brevo et les outils de mesure ;
  - page 404 personnalisée ;
  - accès à `api/config.php` interdit ;
  - redirections 301 des anciennes adresses du site Hostinger `[LISTE À FOURNIR]`.

---

## 12. Déploiement sur Hostinger

- Le code est sur GitHub. À chaque push sur `main`, une **GitHub Action** construit le site et publie le dossier `dist/` (PHP compris) sur une branche `deploy`.
- Sur Hostinger : hPanel → Avancé → Git, on relie la branche `deploy` au dossier du site, et on active le déploiement automatique (webhook).
- **On commence par un sous-domaine de test** (par exemple `nouveau.dimotech.fr`). On bascule sur `dimotech.fr` seulement une fois que Morelle a tout validé.
- **Ne touche jamais au dossier du sous-domaine `academy.dimotech.fr`.**
- Solution de secours : envoyer le contenu de `dist/` à la main avec le gestionnaire de fichiers de Hostinger.
- `config.php` est créé une seule fois à la main sur le serveur.

Écris un fichier `DEPLOIEMENT.md` en français, pas à pas, pour une personne qui n'est pas développeuse.

---

## 13. Méthode de travail

Morelle travaille sur un Chromebook et validera étape par étape.

1. **Avant de coder**, résume en 10 lignes ce que tu as compris. Pose-moi au maximum 5 questions, et seulement si quelque chose te bloque vraiment. Pour le reste, avance avec des `[À COMPLÉTER]`.
2. **Phase 1** : installation du projet, système de design (variables, typos, grille, boutons, champs, étiquettes, séparateurs), en-tête, pied de page, puis la **page d'accueil en français**. Prends des captures (Playwright) en 375 px et en 1440 px, corrige ce qui ne va pas, puis montre-les-moi et **attends ma validation** avant de continuer.
3. **Phase 2** : toutes les autres pages en français.
4. **Phase 3** : la version anglaise.
5. **Phase 4** : formulaires, `form.php` et Brevo, avec un mode test qui n'appelle pas l'API.
6. **Phase 5** : audit Lighthouse, accessibilité et responsive (360, 390, 768, 1024, 1440 px), puis corrections.
7. **Phase 6** : `.htaccess`, GitHub Action, `DEPLOIEMENT.md`.

Fais un commit clair à la fin de chaque phase. Après chaque page, relis-toi avec la section 7 sous les yeux : si un élément « fait IA », refais-le.

---

## 14. À livrer

- Le site complet en FR et en EN, qui se construit sans erreur (`npm run build`).
- `README.md` : comment lancer le projet.
- `MODIFIER-LE-CONTENU.md` : où changer un texte, ajouter un logo partenaire, un intervenant SADIA ou un événement, et remplacer une photo. Explications simples, sans jargon.
- `DEPLOIEMENT.md`.
- `A-COMPLETER.md` : la liste de tous les `[À COMPLÉTER]`, `[À CONFIRMER]` et `[À FAIRE VALIDER]`, page par page.

---

## 15. Ce que Morelle doit encore fournir (laisse des emplacements propres)

- Le portrait pro (`assets/photos/morelle-atin-portrait.jpg`).
- Les logos des partenaires SADIA 2026 (`assets/partenaires/`) et les références clients (`assets/clients/`).
- Le guide PDF « Débuter en Data Analyse » et sa couverture (`assets/guide/`).
- L'adresse et les liens des réseaux sociaux.
- Les dates et le lieu du SADIA 2027, les niveaux de partenariat, les intervenants et le programme.
- La clé API Brevo et les identifiants de listes.
- La liste des anciennes adresses du site, pour les redirections.
