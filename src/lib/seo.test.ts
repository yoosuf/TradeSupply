import { describe, expect, it } from 'vitest';
import { absoluteUrl, createSeoHead, serializeJsonLd, validateJsonLd } from './seo';

describe('SEO metadata', () => {
  it('normalizes canonical URLs against the configured site origin', () => {
    expect(absoluteUrl('/catalogue', 'https://example.test')).toBe(
      'https://example.test/catalogue',
    );
  });

  it('validates and safely serializes JSON-LD', () => {
    const graph = validateJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': 'https://example.test/#website',
          name: 'TradeSupply',
          url: 'https://example.test',
          publisher: { '@id': 'https://example.test/#organization' },
          inLanguage: 'en-LK',
        },
      ],
    });

    expect(serializeJsonLd(graph)).not.toContain('<');
  });

  it('produces canonical, indexable head metadata by default', () => {
    const head = createSeoHead({
      path: '/catalogue',
      title: 'Catalogue | TradeSupply',
      description: 'Wholesale catalogue',
      graph: [
        {
          '@type': 'WebSite',
          '@id': 'https://tradesupply.demo/#website',
          name: 'TradeSupply',
          url: 'https://tradesupply.demo',
          publisher: { '@id': 'https://tradesupply.demo/#organization' },
          inLanguage: 'en-LK',
        },
      ],
    });

    expect(head.links).toEqual([{ rel: 'canonical', href: absoluteUrl('/catalogue') }]);
    expect(head.meta).toContainEqual({ name: 'robots', content: 'index, follow' });
  });
});
