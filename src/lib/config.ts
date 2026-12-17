export const brand = {
  name: 'TradeSupply',
  tagline: 'Wholesale, made simpler.',
  supportEmail: 'hello@tradesupply.demo',
  phone: '+94 11 555 0180',
  demoEmail: 'demo@tradesupply.demo',
} as const;

const normalizeSiteUrl = (value?: string) => {
  if (!value?.trim()) return undefined;
  try {
    return new URL(value.trim()).origin.replace(/\/$/, '');
  } catch {
    return undefined;
  }
};

/** Absolute origin used for canonical URLs, Open Graph tags, and sitemap entries. */
export const siteUrl =
  normalizeSiteUrl(import.meta.env.VITE_SITE_URL) ??
  (typeof window === 'undefined'
    ? 'https://tradesupply.demo'
    : window.location.origin.replace(/\/$/, ''));
export const money = (amount: number) =>
  new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    maximumFractionDigits: 0,
  }).format(amount);
