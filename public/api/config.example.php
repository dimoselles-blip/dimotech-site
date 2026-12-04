<?php
/*
 * ───────────────────────────────────────────────────────────────
 * Réglages des formulaires du site (lus par form.php)
 * ───────────────────────────────────────────────────────────────
 * Ce fichier est un MODÈLE. Sur le serveur Hostinger :
 *   1. faites-en une copie nommée « config.php », dans le même
 *      dossier « api » ;
 *   2. remplissez la clé API et les numéros de listes Brevo ;
 *   3. passez « mode_test » à false quand tout est prêt.
 * Le pas-à-pas complet est dans BREVO.md.
 *
 * config.php contient la clé API Brevo. Il ne doit JAMAIS être mis
 * sur GitHub (il est exclu par .gitignore), ni envoyé par e-mail
 * ou par WhatsApp.
 */

return [
    // Mode test : true = rien n'est envoyé à Brevo. Chaque envoi est
    // seulement écrit dans le fichier data/mode-test.php, pour vérifier
    // que les formulaires fonctionnent. Passez à false pour la mise en ligne.
    'mode_test' => true,

    // Clé API Brevo (Brevo → votre nom en haut à droite → SMTP et API
    // → Clés API → Générer une nouvelle clé). Elle commence par « xkeysib- ».
    'cle_api' => '', // [À COMPLÉTER]

    // Numéro (ID) de chaque liste Brevo : menu Contacts → Listes.
    'listes' => [
        'guide'      => 0, // [À COMPLÉTER : ID de la liste « Guide data »]
        'contact'    => 0, // [À COMPLÉTER : ID de la liste « Prospects entreprises »]
        'attente'    => 0, // [À COMPLÉTER : ID de la liste « SADIA 2027 »]
        'partenaire' => 0, // [À COMPLÉTER : ID de la liste « Partenaires SADIA »]
        'newsletter' => 0, // [À COMPLÉTER : ID de la liste « Newsletter »]
    ],

    // E-mail envoyé à l'équipe pour chaque demande de contact
    // ou de partenariat SADIA.
    'notification' => [
        'destinataire'   => 'contact@dimotech.fr',
        // Adresse d'expédition : elle doit être reconnue par Brevo
        // (menu Expéditeurs, domaines et IP dédiées).
        'expediteur'     => 'contact@dimotech.fr',
        'nom_expediteur' => 'Site DIMO Tech',
    ],

    // Nom des attributs dans Brevo (Contacts → Paramètres → Attributs
    // de contact). Selon la langue du compte, le prénom s'appelle
    // PRENOM ou FIRSTNAME, et le nom NOM ou LASTNAME : vérifiez.
    // Mettez '' pour ne pas enregistrer une information dans Brevo.
    'attributs' => [
        'prenom'       => 'PRENOM',
        'nom'          => 'NOM',
        'telephone'    => 'TELEPHONE',
        'entreprise'   => 'ENTREPRISE',
        'fonction'     => 'FONCTION',
        'organisation' => 'ORGANISATION',
        'profil'       => 'PROFIL',
        'objectif'     => 'OBJECTIF',
        'sujet'        => 'SUJET',
        'budget'       => 'BUDGET',
        'niveau'       => 'NIVEAU',
        'source'       => 'SOURCE',
        'langue'       => 'LANGUE',
    ],

    // Anti-spam : nombre maximum d'envois depuis une même connexion
    // (adresse IP) sur une période, en minutes.
    'limite_envois'  => 5,
    'limite_minutes' => 10,

    // Dossier des fichiers de suivi (mode test, envois en échec,
    // compteurs anti-spam). Par défaut : « data », à côté de form.php.
    'dossier_donnees' => __DIR__ . '/data',

    // Adresse de l'API Brevo : ne pas modifier.
    'api_url' => 'https://api.brevo.com/v3',
];
