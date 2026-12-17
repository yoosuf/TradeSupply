import { siteUrl } from '../lib/config';
import {
  createBreadcrumbNode,
  createItemListNode,
  createOrganizationNode,
  createProductNode,
  createSeoHead,
  createWebPageNode,
  createWebSiteNode,
  entityUrl,
  type JsonLdNode,
  type SeoBreadcrumb,
} from '../lib/seo';
import { products, warehouses } from '../mocks/data';

const organizationId = entityUrl('/', 'organization');
const websiteId = entityUrl('/', 'website');

const organizationNode = createOrganizationNode({
  id: organizationId,
  url: siteUrl,
  streetAddress: warehouses[0].address,
  addressLocality: 'Colombo',
  addressCountry: 'LK',
});

const websiteNode = createWebSiteNode({ id: websiteId, organizationId });

const homeCrumb: SeoBreadcrumb[] = [{ label: 'Home', to: '/' }];
const childCrumbs = (label: string): SeoBreadcrumb[] => [...homeCrumb, { label }];
const productCrumbs = (label: string): SeoBreadcrumb[] => [
  ...homeCrumb,
  { label: 'Catalogue', to: '/catalogue' },
  { label },
];

function pageHead({
  path,
  title,
  description,
  breadcrumbs = [],
  mainEntityId,
  noIndex = false,
  nodes = [],
}: {
  path: string;
  title: string;
  description: string;
  breadcrumbs?: SeoBreadcrumb[];
  mainEntityId?: string;
  noIndex?: boolean;
  nodes?: JsonLdNode[];
}) {
  const breadcrumbId = breadcrumbs.length ? entityUrl(path, 'breadcrumb') : undefined;
  const graph: JsonLdNode[] = [
    organizationNode,
    websiteNode,
    createWebPageNode({
      id: entityUrl(path, 'webpage'),
      name: title,
      description,
      url: siteUrl + (path === '/' ? '/' : path),
      siteId: websiteId,
      organizationId,
      mainEntityId,
      breadcrumbId,
      noIndex,
    }),
    ...(breadcrumbId
      ? [createBreadcrumbNode({ id: breadcrumbId, items: breadcrumbs, path })]
      : []),
    ...nodes,
  ];

  return createSeoHead({ path, title, description, graph, noIndex });
}

const publicPageHead = (path: string, title: string, description: string) =>
  pageHead({
    path,
    title,
    description,
    breadcrumbs: childCrumbs(title.replace(/\s*\|.*$/, '')),
  });

const privatePageHead = (path: string, title: string, description: string) =>
  pageHead({ path, title, description, noIndex: true });

export const seo = {
  home: () => {
    const listId = entityUrl('/', 'featured-products');
    return pageHead({
      path: '/',
      title: 'TradeSupply — Wholesale, made simpler',
      description:
        'TradeSupply is a single-source wholesale supplier for businesses — transparent volume pricing, verified stock, and flexible fulfilment.',
      mainEntityId: listId,
      nodes: [
        createItemListNode({
          id: listId,
          name: 'Featured wholesale lines',
          items: products.slice(0, 4).map((product) => ({
            name: product.name,
            path: `/products/${product.id}`,
          })),
        }),
      ],
    });
  },

  catalogue: () => {
    const listId = entityUrl('/catalogue', 'products');
    return pageHead({
      path: '/catalogue',
      title: 'Wholesale catalogue | TradeSupply',
      description: `Browse ${products.length} wholesale product lines from one trusted supplier, with volume pricing and flexible fulfilment for businesses.`,
      breadcrumbs: childCrumbs('Catalogue'),
      mainEntityId: listId,
      nodes: [
        createItemListNode({
          id: listId,
          name: 'TradeSupply wholesale catalogue',
          items: products.map((product) => ({
            name: product.name,
            path: `/products/${product.id}`,
          })),
        }),
      ],
    });
  },

  product: (id: string) => {
    const product = products.find((item) => item.id === id);
    if (!product) {
      return pageHead({
        path: '/catalogue',
        title: 'Product not found | TradeSupply',
        description: 'The requested wholesale product is not available in the TradeSupply catalogue.',
        noIndex: true,
      });
    }
    const path = `/products/${product.id}`;
    const productId = entityUrl(path, 'product');
    return pageHead({
      path,
      title: `${product.name} — Wholesale supply | TradeSupply`,
      description: `${product.name} (${product.packSize}) is available for business accounts from TradeSupply. Sign in to view volume pricing and place an order.`,
      breadcrumbs: productCrumbs(product.name),
      mainEntityId: productId,
      nodes: [
        createProductNode({
          id: productId,
          name: product.name,
          sku: product.sku,
          description: product.description,
          category: product.category,
          packSize: product.packSize,
          unit: product.unit,
          moq: product.moq,
          inStock: product.stock > 0,
        }),
      ],
    });
  },

  cart: () =>
    privatePageHead(
      '/cart',
      'Your order | TradeSupply',
      'Review your TradeSupply wholesale order. Business sign-in is required to view prices and continue to checkout.',
    ),

  login: () =>
    privatePageHead(
      '/login',
      'Business sign in | TradeSupply',
      'Sign in to your verified TradeSupply business account to view wholesale pricing and manage orders.',
    ),

  register: () =>
    privatePageHead(
      '/register',
      'Open a business account | TradeSupply',
      'Apply for a verified TradeSupply business account to unlock wholesale pricing and flexible fulfilment.',
    ),

  checkout: () =>
    privatePageHead(
      '/checkout',
      'Checkout | TradeSupply',
      'Complete your simulated TradeSupply demo order with warehouse pickup, transport, and business payment options.',
    ),

  confirmation: (id: string) =>
    privatePageHead(
      `/confirmation/${encodeURIComponent(id)}`,
      'Order confirmed | TradeSupply',
      'Your simulated TradeSupply order confirmation and reference details.',
    ),

  dashboard: () =>
    privatePageHead(
      '/dashboard',
      'Business workspace | TradeSupply',
      'Manage order history, reorder wholesale lines, and review your TradeSupply business profile.',
    ),

  admin: () =>
    privatePageHead(
      '/admin',
      'Supplier console | TradeSupply',
      'Demonstration supplier console for managing TradeSupply catalogue pricing and simulated operations.',
    ),

  about: () =>
    publicPageHead(
      '/about',
      'About TradeSupply | Wholesale partner for businesses',
      'Learn how TradeSupply helps retailers, cafés, hospitality teams, and makers buy dependable wholesale stock from one supplier.',
    ),

  vision: () =>
    publicPageHead(
      '/vision',
      'Our vision & mission | TradeSupply',
      'Our vision is a more connected network of businesses across Sri Lanka with clear, fair, and dependable wholesale access.',
    ),

  contact: () =>
    publicPageHead(
      '/contact',
      'Contact TradeSupply | Business support',
      'Contact the TradeSupply team for help with business accounts, wholesale orders, and fulfilment questions.',
    ),

  privacy: () =>
    publicPageHead(
      '/privacy',
      'Privacy policy | TradeSupply',
      'How the TradeSupply demonstration handles session, cart, and order data, and what a production deployment would add.',
    ),

  terms: () =>
    publicPageHead(
      '/terms',
      'Terms & conditions | TradeSupply',
      'Commercial terms for the TradeSupply prototype and the policies a production wholesale service would publish.',
    ),

};
