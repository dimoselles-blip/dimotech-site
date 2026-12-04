<?php
/*
 * ───────────────────────────────────────────────────────────────
 * Réception des formulaires du site → Brevo
 * ───────────────────────────────────────────────────────────────
 * Formulaires : guide, contact, newsletter, attente (SADIA 2027)
 * et partenaire (SADIA).
 *
 * Pour chaque envoi, ce script :
 *   1. écarte le spam (champ piège, envoi trop rapide, trop d'envois
 *      depuis la même connexion, envoi depuis un autre site) ;
 *   2. vérifie chaque champ ;
 *   3. crée ou met à jour le contact dans Brevo, dans la bonne liste ;
 *   4. pour Contact et Partenariat, prévient l'équipe par e-mail ;
 *   5. renvoie vers la page Merci, ou répond en JSON au script du site.
 *
 * Réglages : config.php (modèle : config.example.php, aide : BREVO.md).
 * Textes et valeurs autorisées : formulaires.json, généré au build à
 * partir des fichiers de contenu du site.
 * Nécessite PHP 8.1 ou plus récent.
 */

declare(strict_types=1);

header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
header('Referrer-Policy: same-origin');
date_default_timezone_set('Africa/Porto-Novo');

const TYPES = ['guide', 'contact', 'newsletter', 'attente', 'partenaire'];

/* Durée minimale de remplissage (en millisecondes), mesurée par le script du site. */
const DUREE_MIN_MS = 2500;

/*
 * Champs de chaque formulaire.
 * genre : texte (une ligne), long (plusieurs lignes), email, tel,
 *         choix (valeur d'une liste de formulaires.json), niveau.
 * libelle : intitulé du champ dans formulaires.json (rubrique « champs »).
 */
const REGLES = [
    'guide' => [
        'objectif' => ['genre' => 'choix', 'liste' => 'objectif', 'requis' => true],
        'prenom'   => ['genre' => 'texte', 'requis' => true],
        'email'    => ['genre' => 'email', 'requis' => true],
        // Absents de la version courte du formulaire (fin des pages Services)
        'profil'   => ['genre' => 'choix', 'liste' => 'profil', 'requis' => false],
        'whatsapp' => ['genre' => 'tel', 'requis' => false],
    ],
    'contact' => [
        'nom'        => ['genre' => 'texte', 'requis' => true, 'libelle' => 'nomComplet'],
        'email'      => ['genre' => 'email', 'requis' => true],
        'entreprise' => ['genre' => 'texte', 'requis' => false],
        'fonction'   => ['genre' => 'texte', 'requis' => false],
        'telephone'  => ['genre' => 'tel', 'requis' => true],
        'sujet'      => ['genre' => 'choix', 'liste' => 'sujet', 'requis' => true],
        'budget'     => ['genre' => 'choix', 'liste' => 'budget', 'requis' => false],
        'message'    => ['genre' => 'long', 'requis' => true],
    ],
    'newsletter' => [
        'email' => ['genre' => 'email', 'requis' => true, 'libelle' => 'newsletterEmail'],
    ],
    'attente' => [
        'prenom'       => ['genre' => 'texte', 'requis' => true],
        'nom'          => ['genre' => 'texte', 'requis' => true],
        'email'        => ['genre' => 'email', 'requis' => true],
        'organisation' => ['genre' => 'texte', 'requis' => false],
        'profil'       => ['genre' => 'choix', 'liste' => 'profil', 'requis' => true],
    ],
    'partenaire' => [
        'organisation' => ['genre' => 'texte', 'requis' => true],
        'nom'          => ['genre' => 'texte', 'requis' => true, 'libelle' => 'contact'],
        'email'        => ['genre' => 'email', 'requis' => true],
        'telephone'    => ['genre' => 'tel', 'requis' => true],
        'niveau'       => ['genre' => 'niveau', 'requis' => false],
        'message'      => ['genre' => 'long', 'requis' => true],
    ],
];

/* Longueurs maximales (les mêmes que dans les formulaires du site). */
const LONGUEURS = ['texte' => 200, 'long' => 5000, 'email' => 254, 'tel' => 30, 'choix' => 200, 'niveau' => 200];

/* Formulaires qui envoient un e-mail de notification à l'équipe. */
const AVEC_NOTIFICATION = ['contact', 'partenaire'];

/* Formulaires où la personne accepte explicitement de recevoir des e-mails :
   si elle s'était désinscrite, elle est réinscrite (sinon le guide n'arriverait pas). */
const REINSCRIPTION = ['guide', 'newsletter', 'attente'];

// ───────────────────────────────────────────────────────────────

$enJson = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');
$lang = ($_POST['langue'] ?? '') === 'en' ? 'en' : 'fr';
$textes = charger_textes($lang);
$source = chemin_source($_POST['source'] ?? '');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    header('Content-Type: text/plain; charset=utf-8');
    echo $lang === 'en' ? 'Method not allowed.' : 'Méthode non autorisée.';
    exit;
}

$type = $_POST['formulaire'] ?? '';
if (!is_string($type) || !in_array($type, TYPES, true)) {
    echec('envoi', 400);
}

// 1. Spam : le champ piège, invisible, ne doit pas être rempli.
//    On répond comme si tout s'était bien passé, sans rien enregistrer.
if (trim((string) ($_POST['site_web'] ?? '')) !== '') {
    succes($type);
}

// 1 bis. Envoi depuis un autre site : refusé.
if (!origine_valide()) {
    echec('envoi', 403);
}

// 1 ter. Formulaire rempli en moins de 2,5 secondes : sans doute un robot.
//        (Sans JavaScript, la durée n'est pas mesurée et ce contrôle est ignoré.)
$duree = $_POST['duree'] ?? '';
if (is_string($duree) && ctype_digit($duree) && (int) $duree < DUREE_MIN_MS) {
    echec('envoi', 400);
}

// 2. Vérification des champs.
[$valeurs, $erreurs] = verifier($type, $textes);
if ($erreurs) {
    erreurs_champs($type, $erreurs);
}

// Réglages (config.php).
$config = charger_config();
$dossier = dossier_donnees($config);

// 1 quater. Trop d'envois depuis la même connexion.
if (limite_atteinte($config, $dossier)) {
    echec('limite', 429);
}

$contact = donnees_contact($type, $valeurs, $config, $lang, $source);
$notification = in_array($type, AVEC_NOTIFICATION, true)
    ? donnees_notification($type, $valeurs, $config, $lang, $source)
    : null;

// Mode test : rien n'est envoyé à Brevo, tout est noté dans data/mode-test.php.
if ($config !== null && !empty($config['mode_test'])) {
    journal($dossier, 'mode-test.php', [
        'date' => date('c'),
        'formulaire' => $type,
        'contact' => $contact,
        'notification' => $notification,
    ]);
    succes($type, true);
}

if ($config === null || trim((string) ($config['cle_api'] ?? '')) === '') {
    error_log('form.php : config.php absent ou clé API vide. Voir BREVO.md.');
    a_traiter($dossier, $type, $valeurs, $lang, $source, 'configuration manquante');
    echec('envoi', 503);
}

// 3. Contact dans Brevo.
$etatContact = creer_contact($config, $dossier, $type, $contact);
$contactOk = $etatContact !== 'echec';
if ($etatContact === 'sans-attributs') {
    a_traiter($dossier, $type, $valeurs, $lang, $source, 'attributs refusés par Brevo');
}

// 4. Notification à l'équipe.
$notificationOk = false;
if ($notification !== null) {
    $reponse = brevo($config, '/smtp/email', $notification);
    $notificationOk = $reponse['statut'] >= 200 && $reponse['statut'] < 300;
    if (!$notificationOk) {
        journal($dossier, 'erreurs.php', [
            'date' => date('c'),
            'formulaire' => $type,
            'etape' => 'notification',
            'statut' => $reponse['statut'],
            'reponse' => $reponse['corps'],
        ]);
    }
}

// Pour Contact et Partenariat, la demande est arrivée si l'un des deux a marché.
$arrive = $notification !== null ? ($contactOk || $notificationOk) : $contactOk;
if (!$contactOk || ($notification !== null && !$notificationOk)) {
    a_traiter($dossier, $type, $valeurs, $lang, $source, $arrive ? 'envoi partiel' : 'échec Brevo');
}
if (!$arrive) {
    echec('envoi', 502);
}

succes($type);

// ───────────────────────────────────────────────────────────────
// Fonctions
// ───────────────────────────────────────────────────────────────

/** Textes de la langue demandée (formulaires.json), avec des valeurs de secours. */
function charger_textes(string $lang): array
{
    $secours = [
        'merci' => $lang === 'en' ? '/en/thank-you/' : '/merci/',
        'erreurs' => $lang === 'en'
            ? [
                'requis' => 'This field is required.',
                'email' => 'Please check the email address.',
                'choix' => 'Please choose an option.',
                'consentement' => 'Please tick the box to continue.',
                'telephone' => 'Please check the phone number.',
                'longueur' => 'This text is too long.',
                'envoi' => 'Your message didn’t go through. Please try again in a moment.',
                'limite' => 'Please try again in a few minutes.',
            ]
            : [
                'requis' => 'Ce champ est obligatoire.',
                'email' => 'Vérifiez l’adresse e-mail.',
                'choix' => 'Choisissez une option.',
                'consentement' => 'Cochez la case pour continuer.',
                'telephone' => 'Vérifiez le numéro de téléphone.',
                'longueur' => 'Ce texte est trop long.',
                'envoi' => 'L’envoi n’a pas abouti. Réessayez dans un instant.',
                'limite' => 'Réessayez dans quelques minutes.',
            ],
        'pageErreur' => $lang === 'en'
            ? ['titre' => 'Your form wasn’t sent.', 'texte' => '', 'retour' => 'Back to the form']
            : ['titre' => 'Le formulaire n’est pas parti.', 'texte' => '', 'retour' => 'Revenir au formulaire'],
        'champs' => [],
        'options' => [],
        'niveaux' => [],
    ];
    static $tout = null;
    if ($tout === null) {
        $fichier = __DIR__ . '/formulaires.json';
        $lu = is_file($fichier) ? json_decode((string) file_get_contents($fichier), true) : null;
        $tout = is_array($lu) ? $lu : [];
    }
    $textes = is_array($tout[$lang] ?? null) ? $tout[$lang] : [];
    return array_replace_recursive($secours, $textes);
}

function charger_config(): ?array
{
    $fichier = __DIR__ . '/config.php';
    if (!is_file($fichier)) {
        return null;
    }
    $config = require $fichier;
    return is_array($config) ? $config : null;
}

/** Page d'origine du formulaire : un chemin du site, rien d'autre. */
function chemin_source(mixed $valeur): string
{
    $valeur = is_string($valeur) ? trim($valeur) : '';
    return preg_match('#^/[a-z0-9/_-]{0,200}$#i', $valeur) ? $valeur : '/';
}

/** Le formulaire doit être envoyé depuis le site lui-même. */
function origine_valide(): bool
{
    $origine = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origine === '' || $origine === 'null') {
        return true;
    }
    $hote = parse_url($origine, PHP_URL_HOST);
    $ici = preg_replace('/:\d+$/', '', (string) ($_SERVER['HTTP_HOST'] ?? ''));
    return is_string($hote) && $ici !== '' && strcasecmp($hote, (string) $ici) === 0;
}

function longueur(string $texte): int
{
    return function_exists('mb_strlen') ? mb_strlen($texte, 'UTF-8') : strlen($texte);
}

/** Valeur nettoyée d'un champ : caractères de contrôle retirés, espaces superflus enlevés. */
function lire(string $nom, bool $multiligne): string
{
    $valeur = $_POST[$nom] ?? '';
    if (!is_string($valeur) || !preg_match('//u', $valeur)) {
        return '';
    }
    $valeur = str_replace(["\r\n", "\r"], "\n", $valeur);
    $valeur = (string) preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $valeur);
    if (!$multiligne) {
        $valeur = (string) preg_replace('/\s+/u', ' ', $valeur);
    }
    return trim($valeur);
}

function telephone_valide(string $valeur): bool
{
    if (!preg_match('/^[+()\d\s.-]+$/', $valeur)) {
        return false;
    }
    $chiffres = strlen((string) preg_replace('/\D/', '', $valeur));
    return $chiffres >= 8 && $chiffres <= 15;
}

/**
 * Vérifie les champs d'un formulaire.
 * Renvoie [valeurs nettoyées, erreurs (nom du champ => code)].
 */
function verifier(string $type, array $textes): array
{
    $valeurs = [];
    $erreurs = [];

    foreach (REGLES[$type] as $nom => $regle) {
        $genre = $regle['genre'];
        $valeur = lire($nom, $genre === 'long');

        if ($valeur === '') {
            if ($regle['requis']) {
                $erreurs[$nom] = in_array($genre, ['choix', 'niveau'], true) ? 'choix' : 'requis';
            }
            $valeurs[$nom] = '';
            continue;
        }
        if (longueur($valeur) > LONGUEURS[$genre]) {
            $erreurs[$nom] = 'longueur';
            continue;
        }

        switch ($genre) {
            case 'email':
                $valeur = strtolower($valeur);
                if (!filter_var($valeur, FILTER_VALIDATE_EMAIL)) {
                    $erreurs[$nom] = 'email';
                }
                break;
            case 'tel':
                if (!telephone_valide($valeur)) {
                    $erreurs[$nom] = 'telephone';
                }
                break;
            case 'choix':
                $options = $textes['options'][$regle['liste']] ?? [];
                if (!$options) {
                    // Liste vide : le champ n'est pas affiché sur le site, on ignore la valeur.
                    $valeur = '';
                } elseif (!array_key_exists($valeur, $options)) {
                    $erreurs[$nom] = 'choix';
                }
                break;
            case 'niveau':
                // Liste déroulante si les niveaux sont renseignés, sinon texte libre.
                $niveaux = $textes['niveaux'] ?? [];
                if ($niveaux && !in_array($valeur, $niveaux, true)) {
                    $erreurs[$nom] = 'choix';
                }
                break;
        }
        $valeurs[$nom] = $valeur;
    }

    if (($_POST['consentement'] ?? '') !== '1') {
        $erreurs['consentement'] = 'consentement';
    }

    return [$valeurs, $erreurs];
}

/** Dossier des fichiers de suivi, protégé contre la lecture depuis le web. */
function dossier_donnees(?array $config): ?string
{
    $dossier = rtrim((string) ($config['dossier_donnees'] ?? __DIR__ . '/data'), '/');
    if (!is_dir($dossier) && !@mkdir($dossier, 0750, true)) {
        error_log("form.php : impossible de créer le dossier $dossier");
        return null;
    }
    if (!is_file("$dossier/.htaccess")) {
        @file_put_contents(
            "$dossier/.htaccess",
            "# Dossier privé : rien ici ne doit être lisible depuis le web.\n"
            . "<IfModule mod_authz_core.c>\n  Require all denied\n</IfModule>\n"
            . "<IfModule !mod_authz_core.c>\n  Order deny,allow\n  Deny from all\n</IfModule>\n"
        );
        @file_put_contents("$dossier/index.html", '');
    }
    return $dossier;
}

/**
 * Ajoute une ligne à un fichier de suivi. Les fichiers portent l'extension
 * .php et commencent par « exit » : même ouverts depuis le web, ils
 * n'affichent rien. On les lit avec le gestionnaire de fichiers d'Hostinger.
 */
function journal(?string $dossier, string $fichier, array $ligne): void
{
    $json = json_encode($ligne, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($dossier === null || $json === false) {
        error_log("form.php : $fichier : " . ($json ?: 'données illisibles'));
        return;
    }
    $chemin = "$dossier/$fichier";
    $entete = is_file($chemin) ? '' : "<?php exit; ?>\n";
    if (@file_put_contents($chemin, $entete . $json . "\n", FILE_APPEND | LOCK_EX) === false) {
        error_log("form.php : écriture impossible dans $chemin");
    }
}

/** Garde une copie d'un envoi que Brevo n'a pas reçu, pour ne perdre aucune demande. */
function a_traiter(?string $dossier, string $type, array $valeurs, string $lang, string $source, string $raison): void
{
    journal($dossier, 'a-traiter.php', [
        'date' => date('c'),
        'formulaire' => $type,
        'raison' => $raison,
        'langue' => $lang,
        'source' => $source,
        'valeurs' => $valeurs,
    ]);
}

/** Limite simple par connexion. L'adresse IP n'est pas conservée en clair. */
function limite_atteinte(?array $config, ?string $dossier): bool
{
    if ($dossier === null) {
        return false;
    }
    $max = max(1, (int) ($config['limite_envois'] ?? 5));
    $fenetre = 60 * max(1, (int) ($config['limite_minutes'] ?? 10));
    $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '');
    $cle = hash_hmac('sha256', $ip, (string) ($config['cle_api'] ?? '') . __FILE__);

    $repertoire = "$dossier/limites";
    if (!is_dir($repertoire) && !@mkdir($repertoire, 0750, true)) {
        return false;
    }
    // On efface les compteurs dont la période est terminée.
    foreach (glob("$repertoire/*.json") ?: [] as $vieux) {
        if (filemtime($vieux) < time() - $fenetre) {
            @unlink($vieux);
        }
    }

    $fichier = fopen("$repertoire/$cle.json", 'c+');
    if ($fichier === false) {
        return false;
    }
    flock($fichier, LOCK_EX);
    $envois = json_decode((string) stream_get_contents($fichier), true);
    $maintenant = time();
    $envois = array_values(array_filter(
        is_array($envois) ? $envois : [],
        static fn ($t) => is_int($t) && $t > $maintenant - $fenetre
    ));
    $atteinte = count($envois) >= $max;
    if (!$atteinte) {
        $envois[] = $maintenant;
        ftruncate($fichier, 0);
        rewind($fichier);
        fwrite($fichier, (string) json_encode($envois));
    }
    flock($fichier, LOCK_UN);
    fclose($fichier);
    return $atteinte;
}

/** Contact à créer ou mettre à jour dans Brevo (POST /v3/contacts). */
function donnees_contact(string $type, array $valeurs, ?array $config, string $lang, string $source): array
{
    $noms = $config['attributs'] ?? [];
    $attributs = [];
    foreach ($valeurs as $champ => $valeur) {
        if ($valeur === '' || in_array($champ, ['email', 'message'], true)) {
            continue;
        }
        // Le numéro WhatsApp du guide va dans le même attribut que le téléphone.
        $cle = $champ === 'whatsapp' ? 'telephone' : $champ;
        $nom = $noms[$cle] ?? '';
        if (is_string($nom) && $nom !== '') {
            $attributs[$nom] = $valeur;
        }
    }
    foreach (['source' => $source, 'langue' => strtoupper($lang)] as $cle => $valeur) {
        $nom = $noms[$cle] ?? '';
        if (is_string($nom) && $nom !== '') {
            $attributs[$nom] = $valeur;
        }
    }

    $contact = [
        'email' => $valeurs['email'],
        'attributes' => (object) $attributs,
        'updateEnabled' => true,
    ];
    $liste = (int) ($config['listes'][$type] ?? 0);
    if ($liste > 0) {
        $contact['listIds'] = [$liste];
    }
    if (in_array($type, REINSCRIPTION, true)) {
        $contact['emailBlacklisted'] = false;
    }
    return $contact;
}

/** E-mail de notification à l'équipe (POST /v3/smtp/email), toujours en français. */
function donnees_notification(string $type, array $valeurs, ?array $config, string $lang, string $source): array
{
    $fr = charger_textes('fr');
    $lignes = [];
    foreach (REGLES[$type] as $champ => $regle) {
        $valeur = $valeurs[$champ] ?? '';
        if ($valeur === '') {
            continue;
        }
        if ($regle['genre'] === 'choix') {
            $valeur = $fr['options'][$regle['liste']][$valeur] ?? $valeur;
        }
        // « Votre message » s'adresse au visiteur : dans l'e-mail interne, on écrit « Message ».
        $libelle = $champ === 'message' ? 'Message' : ($fr['champs'][$regle['libelle'] ?? $champ] ?? ucfirst($champ));
        $lignes[$libelle] = $valeur;
    }

    if ($type === 'contact') {
        $sujet = $fr['options']['sujet'][$valeurs['sujet']] ?? $valeurs['sujet'];
        $objet = "Site : demande de contact – $sujet – {$valeurs['nom']}";
        $titre = 'Nouvelle demande de contact';
    } else {
        $objet = "Site : demande de partenariat SADIA – {$valeurs['organisation']}";
        $titre = 'Nouvelle demande de partenariat SADIA';
    }
    $pied = sprintf(
        'Envoyé depuis la page %s (version %s du site), le %s. Répondez directement à cet e-mail pour écrire à la personne.',
        $source,
        $lang === 'en' ? 'anglaise' : 'française',
        date('d/m/Y à H:i')
    );

    $h = static fn (string $t): string => htmlspecialchars($t, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    $html = '<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#111">'
        . '<h2 style="font-size:18px;margin:0 0 16px">' . $h($titre) . '</h2>'
        . '<table cellpadding="8" cellspacing="0" style="border-collapse:collapse;max-width:640px">';
    $texte = $titre . "\n\n";
    foreach ($lignes as $libelle => $valeur) {
        $html .= '<tr><th align="left" valign="top" style="border-bottom:1px solid #ddd;white-space:nowrap;color:#555;font-weight:normal">'
            . $h($libelle) . '</th><td style="border-bottom:1px solid #ddd">' . nl2br($h($valeur)) . '</td></tr>';
        $texte .= "$libelle : $valeur\n";
    }
    $html .= '</table><p style="color:#666;font-size:13px;margin-top:16px">' . $h($pied) . '</p></div>';
    $texte .= "\n$pied\n";

    $notif = $config['notification'] ?? [];
    return [
        'sender' => [
            'name' => (string) ($notif['nom_expediteur'] ?? 'Site DIMO Tech'),
            'email' => (string) ($notif['expediteur'] ?? 'contact@dimotech.fr'),
        ],
        'to' => [['email' => (string) ($notif['destinataire'] ?? 'contact@dimotech.fr')]],
        'replyTo' => ['email' => $valeurs['email'], 'name' => $valeurs['nom']],
        'subject' => $objet,
        'htmlContent' => $html,
        'textContent' => $texte,
        'tags' => ['site-' . $type],
    ];
}

/** Appel à l'API Brevo. Renvoie le code HTTP (0 si Brevo n'a pas répondu) et la réponse. */
function brevo(array $config, string $chemin, array $corps): array
{
    $url = rtrim((string) ($config['api_url'] ?? 'https://api.brevo.com/v3'), '/') . $chemin;
    $json = (string) json_encode($corps, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $entetes = [
        'api-key: ' . trim((string) $config['cle_api']),
        'Content-Type: application/json',
        'Accept: application/json',
    ];

    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $json,
            CURLOPT_HTTPHEADER => $entetes,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT => 5,
            CURLOPT_TIMEOUT => 12,
        ]);
        $reponse = curl_exec($ch);
        $statut = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        $erreur = curl_error($ch);
        curl_close($ch);
        return ['statut' => $statut, 'corps' => $reponse === false ? $erreur : (string) $reponse];
    }

    $contexte = stream_context_create(['http' => [
        'method' => 'POST',
        'header' => implode("\r\n", $entetes),
        'content' => $json,
        'timeout' => 12,
        'ignore_errors' => true,
    ]]);
    $reponse = @file_get_contents($url, false, $contexte);
    $entetesRecus = function_exists('http_get_last_response_headers')
        ? (http_get_last_response_headers() ?? [])
        : ($http_response_header ?? []);
    $statut = 0;
    foreach ($entetesRecus as $ligne) {
        if (preg_match('#^HTTP/\S+\s+(\d{3})#', $ligne, $m)) {
            $statut = (int) $m[1];
        }
    }
    return ['statut' => $statut, 'corps' => $reponse === false ? 'pas de réponse' : $reponse];
}

/**
 * Crée ou met à jour le contact. Si Brevo refuse les attributs (attribut
 * absent du compte, par exemple), on réessaie sans eux : l'inscription
 * à la liste compte plus que le détail, qui reste dans a-traiter.php.
 * Renvoie « ok », « sans-attributs » ou « echec ».
 */
function creer_contact(array $config, ?string $dossier, string $type, array $contact): string
{
    $reponse = brevo($config, '/contacts', $contact);
    if ($reponse['statut'] >= 200 && $reponse['statut'] < 300) {
        if (!isset($contact['listIds'])) {
            journal($dossier, 'erreurs.php', [
                'date' => date('c'),
                'formulaire' => $type,
                'etape' => 'contact',
                'statut' => $reponse['statut'],
                'reponse' => 'Contact enregistré sans liste : numéro de liste manquant dans config.php.',
            ]);
        }
        return 'ok';
    }

    journal($dossier, 'erreurs.php', [
        'date' => date('c'),
        'formulaire' => $type,
        'etape' => 'contact',
        'statut' => $reponse['statut'],
        'reponse' => $reponse['corps'],
    ]);

    if ($reponse['statut'] === 400) {
        $simple = $contact;
        $simple['attributes'] = (object) [];
        $reponse = brevo($config, '/contacts', $simple);
        if ($reponse['statut'] >= 200 && $reponse['statut'] < 300) {
            return 'sans-attributs';
        }
        journal($dossier, 'erreurs.php', [
            'date' => date('c'),
            'formulaire' => $type,
            'etape' => 'contact sans attributs',
            'statut' => $reponse['statut'],
            'reponse' => $reponse['corps'],
        ]);
    }
    return 'echec';
}

// ───────────────────────────────────────────────────────────────
// Réponses
// ───────────────────────────────────────────────────────────────

function json(int $statut, array $donnees): never
{
    http_response_code($statut);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($donnees, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/** Envoi réussi : page Merci (ou JSON pour le script du site). */
function succes(string $type, bool $test = false): never
{
    global $enJson, $textes;
    $url = $textes['merci'] . '?formulaire=' . rawurlencode($type);
    if ($enJson) {
        json(200, ['ok' => true, 'redirect' => $url] + ($test ? ['test' => true] : []));
    }
    header('Location: ' . $url, true, 303);
    exit;
}

/** Erreur générale (envoi impossible, trop d'envois…). */
function echec(string $code, int $statut): never
{
    global $enJson, $textes;
    if ($enJson) {
        json($statut, ['ok' => false, 'error' => $code]);
    }
    page_erreur($statut, [$textes['erreurs'][$code] ?? $textes['erreurs']['envoi']]);
}

/** Champs à corriger. */
function erreurs_champs(string $type, array $erreurs): never
{
    global $enJson, $textes;
    if ($enJson) {
        json(422, ['ok' => false, 'errors' => $erreurs]);
    }
    $lignes = [];
    foreach ($erreurs as $champ => $code) {
        $message = $textes['erreurs'][$code] ?? $textes['erreurs']['requis'];
        $regle = REGLES[$type][$champ] ?? [];
        $libelle = $textes['champs'][$regle['libelle'] ?? $champ] ?? '';
        $separateur = $GLOBALS['lang'] === 'en' ? ': ' : "\u{202F}: ";
        $lignes[] = $libelle !== '' ? $libelle . $separateur . $message : $message;
    }
    page_erreur(422, $lignes);
}

/** Petite page d'erreur, pour les navigateurs sans JavaScript. */
function page_erreur(int $statut, array $lignes): never
{
    global $lang, $textes, $source;
    $h = static fn (string $t): string => htmlspecialchars($t, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    $p = $textes['pageErreur'];

    http_response_code($statut);
    header('Content-Type: text/html; charset=utf-8');
    $items = implode('', array_map(static fn ($l) => '<li>' . $h($l) . '</li>', $lignes));
    $intro = $p['texte'] !== '' && count($lignes) > 0 ? '<p>' . $h($p['texte']) . '</p>' : '';
    echo <<<HTML
    <!doctype html>
    <html lang="{$lang}">
    <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>{$h($p['titre'])} – DIMO Tech</title>
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #08111f; color: #eef2f8;
             font: 17px/1.6 system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
      main { width: min(36rem, 100% - 2.5rem); padding: 3rem 0; }
      p.tag { margin: 0 0 1rem; font: 12px/1 ui-monospace, Menlo, Consolas, monospace; letter-spacing: .14em;
              text-transform: uppercase; color: #ff7a52; }
      h1 { margin: 0 0 1.25rem; font-size: clamp(1.75rem, 1.3rem + 2vw, 2.5rem); line-height: 1.15; font-weight: 500; }
      ul { margin: 0 0 2rem; padding: 1rem 1rem 1rem 2.25rem; border-left: 3px solid #ff7a52; background: #0e1a2e; }
      li + li { margin-top: .4rem; }
      a { display: inline-block; padding: .85rem 1.4rem; border-radius: 2px; background: #0a6cf0; color: #fff;
          text-decoration: none; font-weight: 500; }
      a:hover { background: #0859c9; }
      a:focus-visible { outline: 2px solid #4c9bff; outline-offset: 3px; }
    </style>
    </head>
    <body>
    <main>
      <p class="tag">DIMO Tech</p>
      <h1>{$h($p['titre'])}</h1>
      {$intro}
      <ul>{$items}</ul>
      <a href="{$h($source)}">{$h($p['retour'])}</a>
    </main>
    </body>
    </html>
    HTML;
    exit;
}
