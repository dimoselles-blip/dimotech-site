# Brevo : relier les formulaires du site

Ce guide explique, étape par étape, comment brancher les formulaires du site
sur votre compte Brevo. Comptez environ une heure la première fois.
Aucune connaissance technique n'est nécessaire, mais il faut accéder à
**Brevo** et au **hPanel de Hostinger**.

> Les noms des menus de Brevo et de Hostinger peuvent changer légèrement
> d'une version à l'autre. Si un intitulé ne correspond pas exactement,
> cherchez le plus proche.

## Comment ça marche

Le site compte cinq formulaires. Chacun envoie la personne dans une liste
Brevo, avec quelques informations (les « attributs ») qui vous servent
ensuite à cibler vos e-mails.

| Formulaire | Où il se trouve | Liste Brevo | E-mail à l'équipe |
|---|---|---|---|
| Guide gratuit | Accueil, page Guide, fin des pages Services | Guide data | non |
| Contact / devis | Page Contact | Prospects entreprises | oui |
| Liste d'attente SADIA 2027 | Page SADIA | SADIA 2027 | non |
| Devenir partenaire du SADIA | Page SADIA | Partenaires SADIA | oui |
| Lettre d'information | Pied de chaque page | Newsletter | non |

Quand quelqu'un envoie un formulaire, un petit programme placé sur
l'hébergement (`api/form.php`) vérifie les champs, écarte le spam, puis
transmet tout à Brevo. Votre clé API Brevo reste sur le serveur, dans un
fichier `config.php` que vous créez une seule fois (étape 5) : elle n'est
jamais visible sur le site ni sur GitHub.

Le site fonctionne même si le navigateur du visiteur n'exécute pas le
JavaScript.

---

## Étape 1 : créer les 5 listes

Dans Brevo : **Contacts → Listes → Créer une liste**.

Créez ces cinq listes, avec exactement ces noms (le nom est pour vous,
c'est le numéro qui compte) :

1. `Guide data`
2. `Prospects entreprises`
3. `SADIA 2027`
4. `Partenaires SADIA`
5. `Newsletter`

Dans le tableau des listes, notez le **numéro (ID)** de chacune.
Vous en aurez besoin à l'étape 5.

## Étape 2 : créer les attributs

Dans Brevo : **Contacts → Paramètres → Attributs de contact → Ajouter un
attribut**. Créez-les tous avec le type **Texte**.

| Attribut | Rempli par | Ce qu'il contient |
|---|---|---|
| `OBJECTIF` | Guide | `DATA` (« Me lancer dans la data ») ou `IA` (« Mieux utiliser l'IA au quotidien ») |
| `PROFIL` | Guide, SADIA 2027 | `ETUDIANT`, `PROFESSIONNEL`, `ENTREPRENEUR` ou `ENTREPRISE` |
| `TELEPHONE` | Contact, Partenaire, Guide (WhatsApp) | Le numéro, tel que la personne l'a écrit |
| `ENTREPRISE` | Contact | Nom de l'entreprise |
| `FONCTION` | Contact | Fonction de la personne |
| `ORGANISATION` | SADIA 2027, Partenaire | Nom de l'organisation |
| `SUJET` | Contact | `conseil`, `formation`, `solutions`, `communication`, `intervention`, `sadia` ou `autre` |
| `BUDGET` | Contact | Fourchette choisie (quand les fourchettes seront ajoutées au site) |
| `NIVEAU` | Partenaire | Niveau de partenariat envisagé |
| `SOURCE` | Tous | La page d'où le formulaire a été envoyé, par exemple `/guide-data/` |
| `LANGUE` | Tous | `FR` ou `EN` |

**Prénom et nom :** Brevo les a déjà. Selon la langue de votre compte, ils
s'appellent `PRENOM` et `NOM`, ou `FIRSTNAME` et `LASTNAME`. Regardez dans
la liste des attributs : si ce sont `FIRSTNAME` et `LASTNAME`, vous le
signalerez dans `config.php` (étape 5).

**Attention :** n'utilisez pas les attributs `SMS` ou `WHATSAPP` proposés par
Brevo pour le téléphone. Ils refusent les numéros écrits sans indicatif ou
avec des espaces. `TELEPHONE`, en type Texte, accepte tout.

## Étape 3 : authentifier le domaine dimotech.fr

Sans cette étape, vos e-mails risquent d'arriver dans les spams.

1. Dans Brevo : cliquez sur votre nom en haut à droite →
   **Expéditeurs, domaines et IP dédiées → Domaines → Ajouter un domaine**.
   Saisissez `dimotech.fr`.
2. Brevo affiche plusieurs enregistrements à copier : un code Brevo, des
   enregistrements DKIM, et un enregistrement DMARC.
3. Dans un autre onglet, ouvrez le **hPanel de Hostinger → Domaines →
   dimotech.fr → DNS / Serveurs de noms**. Pour chaque enregistrement donné
   par Brevo, cliquez sur « Ajouter un enregistrement » et recopiez le type
   (TXT ou CNAME), le nom et la valeur.
4. **DMARC :** si Brevo ne vous en donne pas, ajoutez celui-ci :
   type `TXT`, nom `_dmarc`, valeur
   `v=DMARC1; p=none; rua=mailto:contact@dimotech.fr`
5. **SPF :** si Brevo vous demande un enregistrement SPF et qu'il en existe
   déjà un (sa valeur commence par `v=spf1`), n'en créez pas un deuxième :
   ajoutez `include:spf.brevo.com` dans celui qui existe, juste avant la fin
   (`~all` ou `-all`).
6. Revenez dans Brevo et cliquez sur **Authentifier**. Les changements DNS
   peuvent prendre quelques heures. Réessayez plus tard si besoin.
7. Toujours dans **Expéditeurs, domaines et IP dédiées → Expéditeurs**,
   vérifiez que `contact@dimotech.fr` figure dans la liste. Sinon, ajoutez-le.

## Étape 4 : créer la clé API

1. Dans Brevo : votre nom en haut à droite → **SMTP et API → Clés API →
   Générer une nouvelle clé API**.
2. Nommez-la `Site dimotech.fr`.
3. Copiez la clé (elle commence par `xkeysib-`). Brevo ne l'affiche qu'une
   fois : collez-la directement dans `config.php` à l'étape suivante.

Ne l'envoyez jamais par e-mail ni par WhatsApp, et ne la mettez pas sur
GitHub. Si elle a circulé par erreur, supprimez-la dans Brevo et créez-en
une nouvelle.

## Étape 5 : créer le fichier config.php sur le serveur

À faire une seule fois, après la première mise en ligne du site.

1. hPanel de Hostinger → **Fichiers → Gestionnaire de fichiers**.
2. Ouvrez le dossier du site (`public_html` pour dimotech.fr, ou le dossier
   du sous-domaine de test), puis le dossier `api`.
3. Faites un clic droit sur `config.example.php` → **Copier**, et nommez la
   copie `config.php`.
4. Ouvrez `config.php` (clic droit → Modifier) et remplissez :
   - `'cle_api' => 'xkeysib-…',` : votre clé, entre les apostrophes ;
   - les cinq numéros de listes notés à l'étape 1, à la place des `0` ;
   - si votre compte utilise `FIRSTNAME` et `LASTNAME` : remplacez `'PRENOM'`
     par `'FIRSTNAME'` et `'NOM'` par `'LASTNAME'`.
5. Laissez `'mode_test' => true` pour l'instant, et enregistrez.

Le fichier est protégé : il ne peut pas être lu depuis un navigateur.

## Étape 6 : tester sans rien envoyer (mode test)

En mode test, les formulaires se comportent normalement pour le visiteur,
mais **rien n'est envoyé à Brevo**. Chaque envoi est seulement noté dans un
fichier, pour vérifier.

1. Sur le site, remplissez chacun des cinq formulaires avec votre propre
   adresse e-mail. Vous devez arriver chaque fois sur la page « Merci »
   (sauf pour la lettre d'information, où un message s'affiche sur place).
2. Dans le Gestionnaire de fichiers, ouvrez `api/data/mode-test.php`. Chaque
   ligne correspond à un envoi : vous y voyez la liste, les attributs et,
   pour Contact et Partenariat, l'e-mail qui aurait été envoyé à l'équipe.
3. Supprimez ensuite le fichier `mode-test.php`.

## Étape 7 : passer en réel

1. Dans `config.php`, remplacez `'mode_test' => true` par
   `'mode_test' => false`, et enregistrez.
2. Refaites un envoi de chaque formulaire avec votre adresse.
3. Vérifiez dans Brevo que vous apparaissez dans chaque liste, avec les bons
   attributs, et que les demandes Contact et Partenariat sont bien arrivées
   dans la boîte `contact@dimotech.fr`.

Si quelque chose ne marche pas, regardez le fichier `api/data/erreurs.php`
et le tableau « En cas de problème » plus bas.

## Étape 8 : envoyer le guide automatiquement

Le site inscrit la personne dans la liste « Guide data ». C'est une
automatisation Brevo qui lui envoie le guide.

1. **Mettre le PDF en ligne.** Le plus simple : dans l'éditeur d'e-mail de
   Brevo, téléversez le PDF dans la bibliothèque de fichiers et utilisez son
   lien. Autre solution : un lien de partage Google Drive en lecture seule.
2. **Créer l'e-mail.** Brevo → **Automatisations → Créer une automatisation
   → Créer à partir de zéro**.
3. Point de départ : **Un contact est ajouté à une liste** → choisissez
   `Guide data`.
4. Action : **Envoyer un e-mail**. Créez un e-mail simple :
   - objet, par exemple : « Votre guide Débuter en Data Analyse » ;
   - un mot d'accueil avec le prénom (insérez la variable du prénom) ;
   - un bouton « Télécharger le guide » qui pointe vers le PDF ;
   - votre signature.
5. Activez l'automatisation, puis testez avec votre adresse (avec un e-mail
   qui n'est pas encore dans la liste « Guide data »).

**Ensuite, des contenus selon l'objectif.** Dans la même automatisation,
après l'envoi du guide, ajoutez une **attente** (par exemple 3 jours) puis
une **condition** sur l'attribut `OBJECTIF` :
- `DATA` : vos contenus pour débuter en analyse de données ;
- `IA` : vos contenus pour mieux utiliser l'IA au travail.

Vous pouvez aussi utiliser `PROFIL` (étudiant, entreprise…) pour affiner.

**À savoir :** l'offre gratuite de Brevo limite le nombre d'e-mails envoyés
par jour. Vérifiez la limite actuelle dans votre compte (rubrique de votre
offre).

## Les fichiers de suivi

Le dossier `api/data/` est créé automatiquement sur le serveur. Il ne peut
pas être lu depuis un navigateur. Ouvrez-le avec le Gestionnaire de fichiers.

| Fichier | Contenu | Que faire |
|---|---|---|
| `mode-test.php` | Les envois faits en mode test | Le supprimer après vos tests |
| `erreurs.php` | Les refus ou pannes de Brevo, avec le message de Brevo | Le lire si un formulaire ne marche pas (voir le tableau ci-dessous) |
| `a-traiter.php` | Les envois que Brevo n'a pas reçus en entier : **aucune demande n'est perdue** | Ajouter ces personnes à la main dans Brevo, puis effacer leurs lignes |
| `limites/` | Les compteurs anti-spam | Rien : ils s'effacent tout seuls |

Pensez à regarder `a-traiter.php` de temps en temps. S'il n'existe pas,
tout va bien.

## En cas de problème

| Ce que vous voyez | Cause probable | Solution |
|---|---|---|
| Le visiteur voit « L'envoi n'a pas abouti » à chaque fois | `config.php` absent, ou clé API vide | Refaire l'étape 5 |
| `erreurs.php` contient `401` et `unrecognised IP address` | Brevo bloque les connexions depuis une adresse inconnue | Brevo → votre nom → **Sécurité → IP autorisées** : autorisez l'adresse du serveur Hostinger (Brevo vous envoie aussi un e-mail pour l'autoriser en un clic) |
| `erreurs.php` contient `401` et `Key not found` | Clé API fausse ou supprimée | Créer une nouvelle clé (étape 4) et la coller dans `config.php` |
| `erreurs.php` contient `400` et le nom d'un attribut | Attribut absent ou mal nommé dans Brevo | Créer l'attribut (étape 2) ou corriger son nom dans `config.php`. En attendant, le contact est quand même ajouté à la liste, et le détail est dans `a-traiter.php` |
| « Contact enregistré sans liste » | Numéro de liste à `0` dans `config.php` | Mettre le bon numéro (étape 1) |
| Pas d'e-mail à l'équipe, `erreurs.php` parle de `sender` | Adresse d'expédition non reconnue par Brevo | Étape 3, point 7 |
| Le guide n'arrive pas | Automatisation inactive, ou e-mail dans les spams | Vérifier l'étape 8, puis l'authentification du domaine (étape 3) |
| Le guide n'arrive pas à une personne qui l'avait déjà demandé | L'automatisation ne part qu'à la première inscription dans la liste « Guide data » | Lui envoyer le lien du guide à la main |
| « Plusieurs envois viennent d'être faits depuis votre connexion » | Plus de 5 envois en 10 minutes depuis la même connexion (protection anti-spam) | Attendre 10 minutes. Pour vos tests, vous pouvez augmenter `limite_envois` dans `config.php` |

## Mesure d'audience (Google Analytics, pixel Meta)

Le bandeau cookies et les outils de mesure s'activent tout seuls dès que
leurs identifiants sont renseignés dans `src/content/reglages.yaml`
(rubrique `mesure`). Tant qu'ils sont vides, rien n'est chargé et aucun
bandeau ne s'affiche. Chaque formulaire envoyé est compté comme un
« lead » (`generate_lead` dans Google Analytics, `Lead` pour Meta), si
la personne a accepté les cookies.

---

## Pour la personne qui développe

Tester les formulaires sur son ordinateur (PHP 8.1 ou plus récent) :

```bash
cp public/api/config.example.php public/api/config.php   # mode test par défaut
npm run build
php -S 127.0.0.1:8080 -t dist
```

Puis ouvrir http://127.0.0.1:8080/contact/ et regarder
`dist/api/data/mode-test.php` après chaque envoi. `public/api/config.php`
est exclu de Git ; supprimez-le avant tout envoi manuel du dossier `dist/`
sur le serveur, pour ne pas écraser le vrai.

Fichiers concernés :
- `public/api/form.php` : réception, vérifications, envoi à Brevo ;
- `public/api/config.example.php` : modèle de réglages ;
- `src/pages/api/formulaires.json.ts` : génère `/api/formulaires.json`
  (valeurs autorisées et messages, tirés des fichiers de contenu) ;
- `src/scripts/forms.ts` : vérification et envoi côté navigateur ;
- `src/scripts/consent.ts` et `src/components/layout/CookieBanner.astro` :
  bandeau cookies, GA4 et pixel Meta.
