import { site } from '../data/site';

export type SchemaEntity = Record<string, unknown>;

interface PageSEO {
  canonicalURL: URL;
  homeURL: URL;
  title: string;
  description: string;
  pageType: 'ProfilePage' | 'CollectionPage' | 'WebPage';
  entities?: SchemaEntity[];
}

export function pageStructuredData({ canonicalURL, homeURL, title, description, pageType, entities = [] }: PageSEO) {
  const person = { '@id': `${homeURL.href}#person` };
  const website = { '@id': `${homeURL.href}#website` };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        ...person,
        name: site.name,
        alternateName: site.aliases,
        url: homeURL.href,
        description: site.description,
        affiliation: { '@type': 'CollegeOrUniversity', name: site.institution },
        sameAs: site.socialLinks.filter((link) => /^https?:/.test(link.href)).map((link) => link.href),
      },
      {
        '@type': 'WebSite',
        ...website,
        name: 'João Gabriel Vaz',
        alternateName: ['jgvaz', 'jg2alv'],
        url: homeURL.href,
        publisher: person,
        inLanguage: ['en', 'pt-BR', 'es'],
      },
      {
        '@type': pageType,
        '@id': `${canonicalURL.href}#page`,
        url: canonicalURL.href,
        name: title,
        description,
        isPartOf: website,
        about: person,
        ...(pageType === 'ProfilePage' ? { mainEntity: person } : {}),
      },
      ...entities,
    ],
  };
}

export function serializeStructuredData(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
