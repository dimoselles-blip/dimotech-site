/**
 * robots.txt : tout le site est ouvert aux moteurs de recherche, sauf le
 * dossier technique des formulaires. Le plan du site est indiqué à la fin.
 * (Le sous-domaine de test, lui, est exclu par le fichier public/.htaccess.)
 */
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('sitemap-index.xml', site).href;
  const body = ['User-agent: *', 'Disallow: /api/', '', `Sitemap: ${sitemap}`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
