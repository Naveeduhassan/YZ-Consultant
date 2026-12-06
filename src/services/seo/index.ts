import {
  DEFAULT_SITE_ORIGIN,
  SITE_DESCRIPTION,
  SITE_LOCALE,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_TITLE_DEFAULT,
} from '../../constants/seo';
import { siteConfig } from '../../data/siteConfig';
import type { JsonLd, PageMetadata, SchemaType } from '../../types/seo';

export function canonicalUrl(path: string, baseOrigin = DEFAULT_SITE_ORIGIN): string {
  const cleanOrigin = baseOrigin.replace(/\/+$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!cleanOrigin) return normalized;
  if (normalized === '/') return cleanOrigin;
  return `${cleanOrigin}${normalized.replace(/\/+$/, '')}`;
}

export function structuredData(
  type: SchemaType,
  data: Record<string, unknown>,
): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  };
}

export function buildHomeMetadata(baseOrigin?: string): PageMetadata {
  return {
    title: SITE_TITLE_DEFAULT,
    description: SITE_DESCRIPTION,
    canonical: canonicalUrl('/', baseOrigin),
    locale: SITE_LOCALE,
  };
}

export function educationalOrganizationJsonLd(baseOrigin = DEFAULT_SITE_ORIGIN): JsonLd {
  const url = canonicalUrl('/', baseOrigin);
  return structuredData('EducationalOrganization', {
    ...(baseOrigin ? { '@id': `${url}/#organization`, url } : {}),
    name: SITE_NAME,
    slogan: SITE_TAGLINE,
    description: SITE_DESCRIPTION,
    telephone: '+92-341-7008691',
    email: siteConfig.contact.email,
    sameAs: siteConfig.social.facebookUrl ? [siteConfig.social.facebookUrl] : [],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Office 8, 1st Floor, MA Tower, Near Public Library, Bypass Road',
      addressLocality: siteConfig.location.city,
      addressRegion: `${siteConfig.location.district}, ${siteConfig.location.province}`,
      addressCountry: 'PK',
    },
  });
}

export function websiteJsonLd(baseOrigin = DEFAULT_SITE_ORIGIN): JsonLd {
  const url = canonicalUrl('/', baseOrigin);
  return structuredData('WebSite', {
    ...(baseOrigin
      ? {
          '@id': `${url}/#website`,
          url,
          publisher: { '@id': `${url}/#organization` },
        }
      : {}),
    name: SITE_NAME,
  });
}
