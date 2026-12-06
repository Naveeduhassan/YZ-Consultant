export type SchemaType = 'EducationalOrganization' | 'WebSite' | 'BreadcrumbList';

export interface JsonLd {
  '@context': 'https://schema.org';
  '@type': SchemaType;
  [key: string]: unknown;
}

export interface PageMetadata {
  title: string;
  description: string;
  canonical: string;
  locale: string;
}
