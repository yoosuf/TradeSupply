# TradeSupply

TradeSupply is a polished B2B wholesale e-commerce prototype built for customer demonstrations. It is a local-first Vite SPA: no backend or real payment gateway is required.

## Run it

```bash
pnpm install
pnpm dev
```

Production verification:

```bash
pnpm typecheck
pnpm test
pnpm build
pnpm e2e
```

The SPA uses TanStack Router with built-in scroll restoration and intent-based route preloading. Customer login and registration forms use React Hook Form with Zod validation.

## Cloudflare deployment

This project is configured as the Cloudflare Worker `wholesale-app` with Workers Static Assets and SPA fallback routing.

Current Worker deployment: <https://wholesale-app.crewdigi.workers.dev>
Current Pages preview: <https://58dc58e5.wholesale-app-3kg.pages.dev>

Authenticate the Cloudflare CLI once, then deploy:

```bash
cf auth login
npm run deploy
# or
pnpm run deploy:cloudflare
```

Use `npm run deploy` or `pnpm run deploy:cloudflare` for this Cloudflare app. The bare `npm deploy` form is not a valid npm script command, and `pnpm deploy` is reserved by pnpm for workspace package deployment.

Preview the packaging without changing live traffic with:

```bash
cf deploy --dry-run
```

## Demo paths

- Storefront: `/`
- Business login: `/login` → enter `demo@tradesupply.demo` → **Send magic link** → **Open simulated magic link**
- Customer dashboard: `/dashboard`
- Admin workspace: `/admin`

The demo account is `demo@tradesupply.demo`. Authentication is email and simulated magic-link only; no password is requested, checked, or stored. Card payments, bank transfers, uploaded receipts, and business verification are simulated.

## Project structure

The application follows a feature-oriented TypeScript structure. See [ARCHITECTURE.md](./ARCHITECTURE.md), [PRD.md](./PRD.md), [PLAN.md](./PLAN.md), and [AGENTS.md](./AGENTS.md) for the operating model and decisions.

- `src/app`: router and navigation adapters.
- `src/components`: shared UI and layout.
- `src/features`: feature-owned validation and UI boundaries.
- `src/services`: pure business rules.
- `src/stores`: persisted demo state.
- `src/types`: shared contracts.
- `src/mocks`: deterministic fixtures.

## Product notes

- Prices are integer LKR amounts and card surcharge is calculated as `round((merchandise + transport) × 0.035)`.
- Catalogue fixtures include 20 products with per-product slabs, MOQ, stock, packaging, and imagery.
- Admin pricing changes persist in local storage and are reflected in product/carts until reset.
- Demonstration transport fees are configurable by total quantity: LKR 2,000 for 1–9 units, LKR 2,500 for 10–24, LKR 3,500 for 25–49, and LKR 5,000 for 50+.
- Unsplash imagery is used for demonstration photography; replace it with approved commercial assets before production.
