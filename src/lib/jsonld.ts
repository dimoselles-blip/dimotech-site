import { ACADEMY_URL } from '~/i18n/routes';
import type { Reglages } from './content';
import { isFilled } from './text';

/** Données structurées de l'organisation (page d'accueil). */
export function organizationLd(site: URL, reglages: Reglages, logoUrl?: string) {
  const c = reglages.contact;
  const sameAs = reglages.reseaux
    .filter((r) => r.entite === 'DIMO Tech' && isFilled(r.url))
    .map((r) => r.url);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': new URL('/#organisation', site).href,
    name: 'DIMO Tech',
    legalName: 'DIMO Group SARL',
    url: new URL('/', site).href,
    ...(logoUrl ? { logo: new URL(logoUrl, site).href } : {}),
    email: c.email,
    telephone: c.telephone,
    foundingDate: '2022',
    founder: { '@type': 'Person', name: 'Morelle ATIN', url: new URL('/morelle-atin/', site).href },
    address: {
      '@type': 'PostalAddress',
      ...(isFilled(c.adresse) ? { streetAddress: c.adresse } : {}),
      addressLocality: 'Cotonou',
      addressCountry: 'BJ',
    },
    areaServed: { '@type': 'Country', name: 'BJ' },
    subOrganization: {
      '@type': 'EducationalOrganization',
      name: 'DIMO Tech Academy',
      url: ACADEMY_URL,
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function breadcrumbLd(site: URL, items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: new URL(item.path, site).href,
    })),
  };
}

/** Fil d'Ariane (données structurées) à partir des liens affichés en haut de page. */
export function crumbsLd(site: URL, home: { label: string; href: string }, crumbs: Array<{ label: string; href?: string }>, current: string) {
  const items = [{ name: home.label, path: home.href }];
  crumbs.forEach((c) => items.push({ name: c.label, path: c.href ?? current }));
  return breadcrumbLd(site, items);
}
