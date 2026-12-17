# TradeSupply Architecture

## Approach

TradeSupply is a local-first React + Vite application with strict TypeScript, TanStack Router, Zustand state, and service-owned business rules. Presentation components consume typed state and domain services; they do not calculate prices or persist data directly.

The current structure is intentionally incremental: shared routing, layout, authentication validation, domain services, and state are separated first, while route-bound views remain together during the prototype phase. This keeps the customer demo easy to navigate while providing clear extraction points for further feature work.

## Layers

- `src/app`: router entry and typed navigation adapters.
- `src/components`: reusable layout and visual components.
- `src/features`: feature-owned validation and future feature UI boundaries.
- `src/types`: shared domain contracts and enums.
- `src/mocks`: deterministic catalogue, businesses, warehouses, and order fixtures.
- `src/services`: pure pricing, cart, transport, and future service boundaries.
- `src/stores`: Zustand application state, local-storage persistence, and demo reset.
- `src/lib`: configuration and shared formatting utilities.

## Key modules

- `src/app/router.ts`: application router entry point.
- `src/app/routing.tsx`: typed Link, Navigate, params, and navigation adapters.
- `src/components/layout/SiteShell.tsx`: shared header, footer, mobile navigation, and page layout.
- `src/components/ProductArt.tsx`: reusable inline SVG product illustrations with brand-aligned tones, replacing external stock imagery.
- `src/features/authentication/validation.ts`: Zod schemas and form contracts for email magic links and registration.
- `src/services/pricing.ts`: quantity slab calculation and cart totals.
- `src/services/transport.ts`: quantity-based delivery fees.
- `src/services/cart.ts`: cart line merging and reorder behavior.
- `src/stores/useTradeStore.ts`: demo session, cart, checkout, orders, and reset state.

## State and persistence

`useTradeStore` owns session, cart, checkout selections, and orders. Non-sensitive demo state is persisted under a versioned local-storage key. Passwords and payment credentials are never persisted or requested.

## Routing and scroll behavior

TanStack Router owns route matching, protected view composition, intent preloading, and scroll restoration. All feature links use the shared adapters in `src/app/routing.tsx` so route behavior stays consistent.

## Design system

Tailwind tokens and reusable component classes are defined in `src/index.css`. The visual language is a clean enterprise palette — ink navy, forest green, cool neutrals, and amber accents — with structured panels, thin borders, controlled shadows, tabular numbers, and consistent focus rings.

## Extension points

The mock service types are intentionally small: a future API implementation can satisfy the same product, business, order, pricing, and configuration contracts without changing route components. The pricing and transport engines are pure and can be moved server-side without changing their inputs/outputs.
