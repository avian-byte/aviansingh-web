import type { Metadata } from 'next';
import { CANONICAL_URL, PORTRAIT, ROLES, SITE, WESTRIDGE } from './site';
import { isIndexed } from './flags';

export const absolute = (path = '/') => `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;

/** Per-page metadata: title, description, canonical, Open Graph and Twitter. */
export function pageMeta(o: { title: string; description: string; path: string; type?: 'website' | 'article' | 'profile'; publishedTime?: string; noindex?: boolean }): Metadata {
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: { title: o.title, description: o.description, url: o.path, type: o.type ?? 'website', siteName: SITE.name, locale: 'en_CA', ...(o.publishedTime ? { publishedTime: o.publishedTime } : {}) },
    twitter: { card: 'summary_large_image', title: o.title, description: o.description },
    // While the site is the one-page card (FLAGS.fullSite off), every page outside INDEXED_WHEN_CARD is noindex.
    ...(o.noindex || !isIndexed(o.path) ? { robots: { index: false, follow: true } } : {}),
  };
}

export const PERSON_ID = `${CANONICAL_URL}/#person`;

/** Person: the entity the whole site is about. sameAs links his verified profiles and the firm he founded. */
export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Avian Singh',
    url: SITE.url,
    image: [absolute(PORTRAIT.hero.jpg), absolute(PORTRAIT.studio.jpg)],
    jobTitle: 'Founder & CEO',
    worksFor: { '@type': 'Organization', name: WESTRIDGE.legalName, url: WESTRIDGE.url },
    founder: [{ '@type': 'Organization', name: WESTRIDGE.legalName, url: WESTRIDGE.url }, { '@type': 'Organization', name: 'Alpha Training' }],
    homeLocation: { '@type': 'Place', name: 'Toronto, Ontario, Canada' },
    description: SITE.description,
    knowsAbout: ['Growth strategy', 'Business consulting', 'Transaction advisory', 'Capital placement', 'Acquisitions', 'Exit strategy', 'Real estate capital strategy', 'Mergers and acquisitions', 'Sales leadership', 'Building sales teams', 'Market entry', 'Key account management', 'High performance coaching', 'Soccer performance training'],
    hasOccupation: [
      { '@type': 'Occupation', name: 'Business consultant', description: 'Consulted on 100+ businesses across industries on growth, strategy and transactions, through Westridge since 2020.' },
      { '@type': 'Occupation', name: 'Transaction advisor', description: 'Advises on capital placement (acquisitions) and dispositions across private businesses and commercial real estate, often where the two overlap.' },
    ],
    sameAs: [SITE.linkedin, WESTRIDGE.url],
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${CANONICAL_URL}/#website`,
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: 'en-CA',
    publisher: { '@id': PERSON_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absolute(it.path) })),
  };
}

export function articleJsonLd(o: { title: string; description: string; path: string; date: string; image: string; section: string; keywords: string[]; wordCount: number; citations: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: o.title,
    description: o.description,
    mainEntityOfPage: absolute(o.path),
    url: absolute(o.path),
    datePublished: o.date,
    dateModified: o.date,
    image: o.image,
    articleSection: o.section,
    keywords: o.keywords.join(', '),
    wordCount: o.wordCount,
    inLanguage: 'en-CA',
    author: { '@type': 'Person', '@id': PERSON_ID, name: 'Avian Singh', url: absolute('/about') },
    publisher: { '@type': 'Person', '@id': PERSON_ID, name: 'Avian Singh' },
    ...(o.citations.length ? { citation: o.citations } : {}),
  };
}

export function profilePageJsonLd() {
  return { '@context': 'https://schema.org', '@type': 'ProfilePage', url: absolute('/about'), mainEntity: { '@id': PERSON_ID }, about: { '@id': PERSON_ID } };
}

export const ROLE_LINES = ROLES;

/** The reading shelf as an ItemList of Book items (author omitted for the Bible, which has no single author). */
export function shelfJsonLd(books: { title: string; author: string; category: string; why: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${absolute('/reading')}#shelf`,
    name: 'Avian’s shelf: books Avian Singh recommends',
    url: absolute('/reading'),
    numberOfItems: books.length,
    author: { '@id': PERSON_ID },
    itemListElement: books.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Book',
        name: b.title,
        ...(b.author === 'Scripture' ? {} : { author: b.author.split(/,\s*| and | with /).map((name) => ({ '@type': 'Person', name: name.trim() })) }),
        genre: b.category,
        description: b.why,
      },
    })),
  };
}
