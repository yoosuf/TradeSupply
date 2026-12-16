export const brand = {
  name: 'TradeSupply',
  tagline: 'Wholesale, made simpler.',
  supportEmail: 'hello@tradesupply.demo',
  phone: '+94 11 555 0180',
  demoEmail: 'demo@tradesupply.demo',
} as const;
export const money = (amount: number) =>
  new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    maximumFractionDigits: 0,
  }).format(amount);
export const imageFor = (query: string) =>
  `https://images.unsplash.com/${query}?auto=format&fit=crop&w=900&q=85`;
