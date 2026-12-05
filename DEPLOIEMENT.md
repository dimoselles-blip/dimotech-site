# Mettre le site en ligne sur Hostinger

Ce guide explique, pas à pas, comment publier le site dimotech.fr et le
tenir à jour. Il ne demande aucune installation : tout se fait dans le
navigateur, depuis GitHub et le hPanel de Hostinger (un Chromebook suffit).

Les intitulés des menus de GitHub et de Hostinger changent parfois un peu.
Si un bouton n'a pas exactement le nom indiqué, cherchez le plus proche.

## Comment ça marche

```
Vous modifiez un fichier sur GitHub (branche « main »)
        │
        ▼
GitHub vérifie et construit le site (2 à 4 minutes),
puis range le résultat dans la branche « deploy »
        │
        ▼
Hostinger récupère la branche « deploy » et met le site à jour
```

- La branche **main** contient les fichiers de travail : textes, photos, code.
- La branche **deploy** contient le site prêt à servir. Elle est remplie
  automatiquement : n'y modifiez jamais rien à la main.
- La clé Brevo n'est **jamais** sur GitHub. Elle est dans le fichier
  `api/config.php`, créé une seule fois à la main sur le serveur. Les mises à
  jour du site ne le touchent pas.

> **Règle d'or : ne touchez jamais au site academy.dimotech.fr.** Il a son
> propre dossier et ses propres réglages sur Hostinger. Rien dans ce guide ne
> le concerne. Si un écran vous propose de modifier, vider ou supprimer
> quelque chose qui porte le nom « academy », arrêtez-vous.

On procède en deux temps :

1. le nouveau site est d'abord publié sur une adresse de test,
   **nouveau.dimotech.fr** (étapes 1 à 6) ;
2. une fois que vous avez tout vérifié et validé, il remplace l'ancien site
   sur **dimotech.fr** (étape 7).

---

## Étape 1 : mettre la nouvelle version sur la branche main

Le site a été construit sur une branche de travail. Il faut la verser dans
`main`, une seule fois.

1. Ouvrez https://github.com/dimoselles-blip/dimotech-site
2. Onglet **Pull requests** → bouton **New pull request**.
3. En haut : **base: main** à gauche, et à droite (compare) la branche de
   travail qui commence par `ccr-`.
4. **Create pull request**, donnez un titre (par exemple « Nouveau site »),
   puis de nouveau **Create pull request**.
5. Cliquez sur **Merge pull request**, puis **Confirm merge**.

Par la suite, vous modifierez directement `main` (voir
`MODIFIER-LE-CONTENU.md`).

## Étape 2 : vérifier que GitHub a construit le site

1. Sur la page du dépôt, onglet **Actions**.
2. La ligne du haut, « Publier le site », tourne pendant 2 à 4 minutes.
3. **Coche verte** : c'est bon. Une nouvelle branche **deploy** apparaît dans
   la liste des branches du dépôt.
4. **Croix rouge** : ouvrez la ligne, puis l'étape en rouge. Le message
   indique en général le fichier et la ligne à corriger. Tant que c'est
   rouge, le site en ligne ne change pas : rien n'est cassé.

Vous pouvez aussi relancer la construction à la main : onglet **Actions** →
**Publier le site** → **Run workflow** → **Run workflow**.

## Étape 3 : créer le site de test nouveau.dimotech.fr

Le site de test doit être un site à part, avec son propre dossier, comme
academy.dimotech.fr.

1. hPanel → **Sites web** → **Ajouter un site web** (ou « Créer ou migrer
   un site web »).
2. Choisissez un **site web vide** (PHP/HTML). Ne choisissez ni WordPress,
   ni Horizons, ni le créateur de sites.
3. Pour le domaine, choisissez d'utiliser un domaine existant et tapez
   **nouveau.dimotech.fr**.
4. Attendez la fin de la création (quelques minutes).
5. Ouvrez le tableau de bord de **nouveau.dimotech.fr** → **Fichiers** →
   **Gestionnaire de fichiers** → dossier `public_html`. Il doit être
   **vide** : supprimez le fichier `default.php` (ou `index.php`) s'il y en a
   un. Hostinger refuse de relier GitHub à un dossier qui contient déjà des
   fichiers.
6. **Sécurité → SSL** : vérifiez que le certificat est installé (il est
   gratuit). Sinon, cliquez sur **Installer**. Son activation peut prendre
   jusqu'à une heure.

## Étape 4 : relier GitHub au site de test

Toujours dans le tableau de bord de **nouveau.dimotech.fr** :

1. **Avancé → Git**.
2. Remplissez :
   - **Dépôt** : `https://github.com/dimoselles-blip/dimotech-site.git`
   - **Branche** : `deploy` (et pas `main`)
   - **Répertoire** : laissez vide (le site va dans `public_html`)
3. Cliquez sur **Créer**. Le dépôt apparaît dans la liste en dessous.
4. Cliquez sur **Déployer** pour une première mise en ligne. Après quelques
   secondes, le dossier `public_html` contient le site.

**Mise à jour automatique.** Pour que chaque modification arrive seule sur
le site :

1. Toujours dans **Avancé → Git**, sur la ligne du dépôt : **Déploiement
   automatique** (Auto deployment). Copiez l'adresse du webhook affichée.
2. Sur GitHub : dépôt → **Settings** → **Webhooks** → **Add webhook**.
3. **Payload URL** : collez l'adresse. Laissez le reste par défaut
   (« Just the push event », « Active »).
4. **Add webhook**.

Désormais, à chaque construction réussie (étape 2), Hostinger récupère la
nouvelle version tout seul, en quelques secondes.

> Le dépôt est **public** : Hostinger peut le lire sans mot de passe. Si un
> jour vous le passez en privé, il faudra utiliser l'adresse
> `git@github.com:dimoselles-blip/dimotech-site.git` et ajouter la clé SSH
> proposée par Hostinger dans GitHub (**Settings → Deploy keys**, en lecture
> seule).

## Étape 5 : créer config.php (une seule fois)

Les formulaires ont besoin de la clé Brevo. Suivez `BREVO.md`, étapes 5 et
6 : dans le Gestionnaire de fichiers de **nouveau.dimotech.fr**, dossier
`public_html/api`, copiez `config.example.php` en `config.php` et
remplissez-le.

- Sur le site de test, laissez `'mode_test' => true` : rien ne part vers
  Brevo, chaque envoi est seulement noté dans `api/data/mode-test.php`.
- Ce fichier n'est ni sur GitHub ni dans la branche `deploy`. Les mises à
  jour ne l'effacent pas.
- Gardez la clé API dans un endroit sûr (un gestionnaire de mots de passe),
  jamais dans un e-mail ou sur WhatsApp. Si un jour vous devez recréer le
  dossier du site, il faudra refaire `config.php`.

## Étape 6 : tester le site de test

Ouvrez https://nouveau.dimotech.fr et vérifiez :

- [ ] l'accueil, chaque page du menu, puis la version anglaise (bouton EN) ;
- [ ] sur téléphone : le menu, la lecture, les boutons ;
- [ ] `http://nouveau.dimotech.fr` renvoie bien vers `https://…` ;
- [ ] une adresse qui n'existe pas (`/nimporte-quoi/`) affiche la page
      « Page introuvable » du site ;
- [ ] les cinq formulaires (contact, guide, lettre d'information, liste
      d'attente SADIA, partenariat) : vous arrivez sur la page « Merci » et
      chaque envoi est noté dans `api/data/mode-test.php` (voir `BREVO.md`) ;
- [ ] le bouton WhatsApp et les liens « appeler » ;
- [ ] le bandeau cookies, seulement si vous avez renseigné Google Analytics ou
      le pixel Meta (voir `BREVO.md`, « Mesure d'audience »).

À savoir sur le site de test :

- il n'apparaît pas dans Google : c'est voulu ;
- les adresses officielles du site (aperçus de partage, plan du site) pointent
  déjà vers dimotech.fr. L'image d'aperçu d'un lien partagé sur WhatsApp ou
  LinkedIn ne se vérifie donc qu'après la bascule.

Quand tout vous convient, passez à l'étape 7.

## Étape 7 : basculer dimotech.fr sur le nouveau site

Aujourd'hui, **dimotech.fr** affiche un site fait avec **Hostinger
Horizons**. Un site Horizons n'a pas de dossier de fichiers : il ne peut pas
recevoir ce site. Il faut donc que dimotech.fr devienne un site web
« classique » de votre hébergement, comme academy.dimotech.fr et
nouveau.dimotech.fr.

### Avant la bascule

1. **Notez les adresses de l'ancien site** (par exemple
   `dimotech.fr/a-propos-de-nous`). Elles serviront aux redirections (voir
   plus bas), pour ne pas perdre les visiteurs qui arrivent par Google ou par
   d'anciens liens.
2. **Vos e-mails continuent de fonctionner** si les réglages DNS du domaine
   restent en place. Ne supprimez aucun enregistrement DNS, en particulier
   ceux de la messagerie (MX) et ceux de Brevo (étape 3 de `BREVO.md`).
3. Choisissez un moment calme : le site peut être indisponible quelques
   minutes.

### La bascule

Cette opération dépend de votre offre et de l'interface de Hostinger du
moment. Le plus sûr est de la faire avec le support de Hostinger (chat en
bas à droite du hPanel). Vous pouvez leur envoyer ce message :

> Bonjour, mon domaine dimotech.fr est actuellement relié à un site
> Hostinger Horizons. Je voudrais le relier à la place à un site web vide
> (PHP/HTML) de mon offre d'hébergement, pour y déployer un dépôt Git.
> Le sous-domaine academy.dimotech.fr est un autre site : il ne doit pas
> être modifié. Les e-mails de dimotech.fr et les enregistrements DNS
> existants (MX, Brevo) doivent être conservés. Pouvez-vous m'indiquer la
> marche à suivre, ou le faire pour moi ?

Une fois que dimotech.fr est un site web vide avec son propre dossier
`public_html` :

1. Refaites l'**étape 4** pour dimotech.fr : **Avancé → Git**, même dépôt,
   branche `deploy`, répertoire vide, **Créer**, **Déployer**, puis le
   **déploiement automatique** avec un second webhook sur GitHub.
2. Refaites l'**étape 5** : `api/config.php` dans le dossier de dimotech.fr.
   Testez en mode test, puis passez en réel (`BREVO.md`, étape 7).
3. Vérifiez le **SSL** de dimotech.fr (**Sécurité → SSL**).

### Après la bascule

- [ ] https://dimotech.fr affiche le nouveau site ;
- [ ] https://www.dimotech.fr et http://dimotech.fr renvoient vers
      https://dimotech.fr ;
- [ ] les formulaires arrivent dans Brevo (mode réel) ;
- [ ] un lien partagé sur WhatsApp affiche l'image d'aperçu ;
- [ ] dans Google Search Console, ajoutez le plan du site :
      `https://dimotech.fr/sitemap-index.xml` ;
- [ ] le site de test n'est plus utile : supprimez le site
      nouveau.dimotech.fr dans hPanel et son webhook dans GitHub
      (**Settings → Webhooks**). Vérifiez deux fois le nom avant de
      supprimer : jamais academy.dimotech.fr.

## Rediriger les anciennes adresses

Quand une ancienne adresse n'existe plus, la redirection envoie le visiteur
(et Google) vers la bonne nouvelle page.

1. Sur GitHub, ouvrez le fichier `public/.htaccess` et cliquez sur le crayon
   (**Edit this file**).
2. Repérez le paragraphe « 3. Anciennes adresses du site ».
3. Ajoutez une ligne par ancienne adresse, **sans** le « # » du début, sur ce
   modèle :

   ```
     RewriteRule ^a-propos-de-nous/?$ /a-propos/ [R=301,L]
     RewriteRule ^nos-formations/?$ /services/formation-entreprise/ [R=301,L]
   ```

   À gauche, l'ancienne adresse sans le nom de domaine ni le premier « / » ;
   à droite, la nouvelle page, avec les « / ».
4. **Commit changes**. La redirection est active après la construction.

Si vous préférez, envoyez simplement la liste des anciennes adresses à la
personne qui s'occupe du site.

## Solution de secours : envoyer le site à la main

Si la liaison avec GitHub ne fonctionne pas, vous pouvez déposer le site
vous-même. Le contenu de la branche `deploy` est exactement le site prêt à
servir.

1. Sur GitHub, choisissez la branche **deploy** (menu des branches en haut à
   gauche), puis **Code → Download ZIP**.
2. hPanel → **Gestionnaire de fichiers** du bon site → dossier
   `public_html`.
3. Envoyez le fichier ZIP (**Téléverser**), puis faites un clic droit →
   **Extraire**.
4. Le ZIP crée un dossier (`dimotech-site-deploy`). Ouvrez-le, sélectionnez
   tout son contenu, y compris les fichiers qui commencent par un point
   (`.htaccess`), et **déplacez-le** dans `public_html`. Acceptez de
   remplacer les fichiers existants.
5. Supprimez le dossier vide et le fichier ZIP.

Ne supprimez jamais `api/config.php` ni le dossier `api/data` : ils
contiennent la clé Brevo et le suivi des formulaires.

## En cas de problème

| Ce que vous voyez | Que faire |
|---|---|
| Croix rouge dans l'onglet **Actions** de GitHub | Ouvrez la ligne puis l'étape en rouge. « Vérifier le code et les contenus » : une erreur dans un fichier de texte, le message donne le fichier et la ligne (voir `MODIFIER-LE-CONTENU.md`, « Si quelque chose ne va pas »). Le site en ligne n'a pas changé. |
| Coche verte, mais le site n'a pas changé | hPanel → **Avancé → Git** → **Déployer**. Sur GitHub, **Settings → Webhooks** → le webhook → **Recent Deliveries** : une croix rouge signale que Hostinger n'a pas été prévenu. Videz aussi le cache : **Performance → CDN → Vider le cache** (si le CDN est actif), puis rechargez la page. |
| « Le répertoire n'est pas vide » en créant la liaison Git | Videz `public_html` (étape 3, point 5), créez la liaison, puis refaites `config.php`. |
| Avertissement de sécurité du navigateur | Le certificat SSL n'est pas encore actif : **Sécurité → SSL**, puis patientez. |
| Erreur 500 sur tout le site | **Avancé → Configuration PHP** : choisissez PHP 8.1 ou plus récent. Si l'erreur continue, contactez le support de Hostinger en précisant que le site utilise un fichier `.htaccess` (Apache). |
| Les formulaires affichent « n'a pas abouti » | Vérifiez que `api/config.php` existe, puis le fichier `api/data/erreurs.php` et le tableau « En cas de problème » de `BREVO.md`. |
| Une ancienne adresse affiche « Page introuvable » | Ajoutez une redirection (voir plus haut). |

---

## Pour la personne qui développe

- **Construction** : `.github/workflows/deploy.yml`, à chaque push sur
  `main`, chaque lundi à 4 h 17 UTC (les événements passés sont filtrés au
  build) et à la demande. `npm ci`, `astro check`, `npm run build`, contrôle
  du résultat, puis copie de `dist/` dans la branche `deploy`, avec un commit
  par publication. L'historique de `deploy` est linéaire : Hostinger fait un
  `reset` puis un `pull`, et les fichiers non suivis (`api/config.php`,
  `api/data/`) restent en place. Si le résultat est identique à la version
  publiée, rien n'est poussé.
- **Adresse du site** : `https://dimotech.fr` par défaut (`astro.config.mjs`).
  Une variable de dépôt `SITE_URL` (Settings → Secrets and variables →
  Actions → Variables) peut la remplacer.
- **`.htaccess`** (`public/.htaccess`, copié dans `dist/`) : HTTPS et
  domaine sans www, slash final, 404 personnalisée (`public/en/.htaccess` pour
  l'anglais), en-têtes de sécurité, cache (`/_astro/` immuable un an, HTML en
  `no-cache`), compression, `X-Robots-Tag: noindex` pour tout autre hôte que
  dimotech.fr, fichiers cachés (dont `.git`) en 404. `api/.htaccess` interdit
  `config.php`, `config.example.php` et `api/data/`.
- **CSP** : les empreintes SHA-256 des scripts intégrés sont calculées après
  le build par `integrations/htaccess-csp.mjs`, qui remplace le marqueur
  `CSP_SCRIPT_HASHES` dans `dist/.htaccess`. Un nouveau script ou service
  tiers impose d'ajouter son domaine dans `public/.htaccess`. Les styles
  utilisent `'unsafe-inline'` (attributs `style` générés).
- **Testé** sur Apache 2.4 avec PHP 8.3 (mod_php) : redirections, 404,
  en-têtes, compression, protection de `api/`, aucune violation CSP sur les
  31 pages (y compris avec GA4 et le pixel Meta activés), et les cinq
  formulaires de bout en bout.
- **Images de partage** : `src/pages/og/[...image].ts` et `src/lib/og.ts`
  (satori + sharp), une image 1200 × 630 par page et par langue, tirée du
  titre SEO.
