# TradeSupply Implementation Plan

## Phase 1 — Foundation and domain contracts

- Create Vite/React/TypeScript/Tailwind toolchain.
- Define typed entities, deterministic mock data, pricing engine, and persisted Zustand store.
- Acceptance: strict typecheck, pricing unit tests, build succeeds.

## Phase 2 — Public storefront

- Build responsive shell, homepage, catalogue, detail page, content pages, search/filter/sort, and cart drawer/page.
- Acceptance: all public routes navigate, products render, quantities and cart update.

## Phase 3 — Business identity and checkout

- Add email magic-link registration/login, protected dashboard, multi-step checkout, pickup or transport, payment simulations, and order confirmation.
- Acceptance: demo customer can complete all payment paths and order appears in dashboard.

## Phase 4 — Administration and resilience

- Add admin layout, pricing/inventory/configuration controls, reset demo, customer-facing state reflection, responsive audits, and scroll restoration.
- Acceptance: admin changes alter storefront calculations and reset restores fixtures.

## Phase 5 — Verification and handoff

- Add Vitest coverage for domain rules and Playwright journeys.
- Run formatting, lint, typecheck, unit tests, production build, and browser checks.
- Update documentation and report any environment-only gates precisely.

## Ongoing cleanup

- Keep route-bound pages split by feature as the prototype grows.
- Keep presentation components free of domain calculations.
- Add a unit test for every new pricing, fulfilment, cart, or authorization rule.
