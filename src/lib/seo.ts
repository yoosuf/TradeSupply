import { z } from 'zod';
import { brand, siteUrl } from './config';

const nonEmpty = z.string().min(1);
const url = z.string().url();
const reference = z.object({ '@id': url }).strict();

const addressSchema = z
  .object({
    '@type': z.literal('PostalAddress'),
    streetAddress: nonEmpty,
    addressLocality: nonEmpty,
    addressCountry: nonEmpty,
  })
  .strict();

const contactPointSchema = z
  .object({
    '@type': z.literal('ContactPoint'),
    contactType: nonEmpty,
    email: z.string().email(),
    telephone: nonEmpty,
    availableLanguage: z.union([nonEmpty, z.array(nonEmpty)]),
  })
  .strict();

const organizationSchema = z
  .object({
    '@type': z.literal('Organization'),
    '@id': url,
    name: nonEmpty,
    url,
    description: nonEmpty,
    email: z.string().email(),
    telephone: nonEmpty,
    address: addressSchema,
    contactPoint: contactPointSchema,
  })
  .strict();

const webSiteSchema = z
  .object({
    '@type': z.literal('WebSite'),
    '@id': url,
    name: nonEmpty,
    url,
    publisher: reference,
    inLanguage: nonEmpty,
  })
  .strict();

const webPageSchema = z
  .object({
    '@type': z.literal('WebPage'),
    '@id': url,
    name: nonEmpty,
    description: nonEmpty,
    url,
    isPartOf: reference,
    about: reference,
    mainEntity: reference.optional(),
    breadcrumb: reference.optional(),
    robots: z.string().optional(),
  })
  .strict();

const listItemSchema = z
  .object({
    '@type': z.literal('ListItem'),
    position: z.number().int().positive(),
    name: nonEmpty,
    item: url,
  })
  .strict();

const breadcrumbListSchema = z
  .object({
    '@type': z.literal('BreadcrumbList'),
    '@id': url,
    itemListElement: z.array(listItemSchema).min(1),
  })
  .strict();

const itemListSchema = z
  .object({
    '@type': z.literal('ItemList'),
    '@id': url,
    name: nonEmpty,
    numberOfItems: z.number().int().nonnegative(),
    itemListElement: z.array(listItemSchema),
  })
  .strict();

const propertyValueSchema = z
  .object({
    '@type': z.literal('PropertyValue'),
    name: nonEmpty,
    value: nonEmpty,
  })
  .strict();

const productSchema = z
  .object({
    '@type': z.literal('Product'),
    '@id': url,
    name: nonEmpty,
    sku: nonEmpty,
    description: nonEmpty,
    category: nonEmpty,
    brand: z.object({ '@type': z.literal('Brand'), name: nonEmpty }).strict(),
    audience: z.object({ '@type': z.literal('BusinessAudience') }).strict(),
    additionalProperty: z.array(propertyValueSchema).min(1),
  })
  .strict();

const jsonLdNodeSchema = z.discriminatedUnion('@type', [
  organizationSchema,
  webSiteSchema,
  webPageSchema,
  breadcrumbListSchema,
  itemListSchema,
  productSchema,
]);

export const jsonLdGraphSchema = z
  .object({
    '@context': z.literal('https://schema.org'),
    '@graph': z.array(jsonLdNodeSchema).min(1),
  })
  .strict();

export type JsonLdGraph = z.infer<typeof jsonLdGraphSchema>;
export type JsonLdNode = JsonLdGraph['@graph'][number];
export type SeoBreadcrumb = { label: string; to?: string };

export const absoluteUrl = (path: string, origin = siteUrl) =>
  new URL(path, `${origin}/`).toString();

export const entityUrl = (path: string, entity: string) =>
  absoluteUrl(`${path}#${entity}`);

/** Parse before injection so malformed structured data never reaches search engines. */
export const validateJsonLd = (graph: JsonLdGraph): JsonLdGraph =>
  jsonLdGraphSchema.parse(graph);

/** Escape `<` so product names can never close the JSON-LD script element. */
export const serializeJsonLd = (graph: JsonLdGraph) =>
  JSON.stringify(validateJsonLd(graph))
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');

export function createOrganizationNode(input: {
  id: string;
  url: string;
  streetAddress: string;
  addressLocality: string;
  addressCountry: string;
}): JsonLdNode {
  return {
    '@type': 'Organization',
    '@id': input.id,
    name: brand.name,
    url: input.url,
    description:
      'A single-source wholesale supplier providing verified stock, volume pricing, and flexible fulfilment to businesses.',
    email: brand.supportEmail,
    telephone: brand.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: input.streetAddress,
      addressLocality: input.addressLocality,
      addressCountry: input.addressCountry,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: brand.supportEmail,
      telephone: brand.phone,
      availableLanguage: ['en'],
    },
  };
}

export function createWebSiteNode(input: {
  id: string;
  organizationId: string;
}): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': input.id,
    name: `${brand.name} wholesale catalogue`,
    url: siteUrl,
    publisher: { '@id': input.organizationId },
    inLanguage: 'en-LK',
  };
}

export function createWebPageNode(input: {
  id: string;
  name: string;
  description: string;
  url: string;
  siteId: string;
  organizationId: string;
  mainEntityId?: string;
  breadcrumbId?: string;
  noIndex?: boolean;
}): JsonLdNode {
  return {
    '@type': 'WebPage',
    '@id': input.id,
    name: input.name,
    description: input.description,
    url: input.url,
    isPartOf: { '@id': input.siteId },
    about: { '@id': input.organizationId },
    ...(input.mainEntityId ? { mainEntity: { '@id': input.mainEntityId } } : {}),
    ...(input.breadcrumbId ? { breadcrumb: { '@id': input.breadcrumbId } } : {}),
    ...(input.noIndex ? { robots: 'noindex, nofollow' } : {}),
  };
}

export function createBreadcrumbNode(input: {
  id: string;
  items: SeoBreadcrumb[];
  path: string;
}): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    '@id': input.id,
    itemListElement: input.items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.to ? absoluteUrl(item.to) : absoluteUrl(input.path),
    })),
  };
}

export function createItemListNode(input: {
  id: string;
  name: string;
  items: Array<{ name: string; path: string }>;
}): JsonLdNode {
  return {
    '@type': 'ItemList',
    '@id': input.id,
    name: input.name,
    numberOfItems: input.items.length,
    itemListElement: input.items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function createProductNode(input: {
  id: string;
  name: string;
  sku: string;
  description: string;
  category: string;
  packSize: string;
  unit: string;
  moq: number;
  inStock: boolean;
}): JsonLdNode {
  return {
    '@type': 'Product',
    '@id': input.id,
    name: input.name,
    sku: input.sku,
    description: input.description,
    category: input.category,
    brand: { '@type': 'Brand', name: brand.name },
    audience: { '@type': 'BusinessAudience' },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Pack size', value: input.packSize },
      { '@type': 'PropertyValue', name: 'Order unit', value: input.unit },
      {
        '@type': 'PropertyValue',
        name: 'Minimum order quantity',
        value: String(input.moq),
      },
      {
        '@type': 'PropertyValue',
        name: 'Availability',
        value: input.inStock ? 'In stock' : 'Out of stock',
      },
    ],
  };
}

export function createSeoHead({
  path,
  title,
  description,
  graph,
  noIndex = false,
}: {
  path: string;
  title: string;
  description: string;
  graph: JsonLdNode[];
  noIndex?: boolean;
}) {
  const canonical = absoluteUrl(path);
  const validated = validateJsonLd({ '@context': 'https://schema.org', '@graph': graph });

  return {
    meta: [
      { title },
      { name: 'description', content: description },
      {
        name: 'robots',
        content: noIndex ? 'noindex, nofollow, noarchive' : 'index, follow',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: brand.name },
      { property: 'og:locale', content: 'en_LK' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { 'script:ld+json': validated },
    ],
    links: [{ rel: 'canonical', href: canonical }],
  };
}
