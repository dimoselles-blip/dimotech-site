// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Adresse publique du site. Sur le sous-domaine de test, la GitHub Action
// remplace cette valeur via la variable SITE_URL.
const SITE_URL = process.env.SITE_URL || 'https://dimotech.fr';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: {
    format: 'directory',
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
  ],
  devToolbar: {
    enabled: false,
  },
});
