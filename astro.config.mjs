// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import htaccessCsp from './integrations/htaccess-csp.mjs';

// Adresse publique du site, utilisée dans les balises (canonical, partage,
// plan du site). Le sous-domaine de test garde ces adresses : il n'est pas
// indexé (voir public/.htaccess). Une variable SITE_URL peut la remplacer.
const SITE_URL = process.env.SITE_URL || 'https://dimotech.fr';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Les styles (7 à 10 Ko compressés par page) sont intégrés au HTML :
    // la page s'affiche sans attendre de fichier CSS, ce qui compte en 3G/4G.
    inlineStylesheets: 'always',
  },
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(merci|thank-you|404)\/?$/.test(page),
    }),
    // En dernier : complète la politique de sécurité de dist/.htaccess.
    htaccessCsp(),
  ],
  devToolbar: {
    enabled: false,
  },
});
