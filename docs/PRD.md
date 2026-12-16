# TradeSupply Product Requirements

## Intent

TradeSupply is a customer-ready frontend prototype for a B2B wholesale marketplace. It demonstrates the complete journey from business discovery and registration through quantity-based purchasing, fulfilment selection, payment simulation, and order history.

## Goals

- Make wholesale purchasing feel faster and clearer than a traditional sales process.
- Demonstrate configurable quantity pricing, savings, fulfilment, and payment states.
- Provide a polished public storefront plus a credible customer dashboard and admin workspace.
- Keep the prototype deterministic, local-first, and safe for customer presentations.

## Users and journeys

1. Prospective business customer: homepage → catalogue → product detail → register.
2. Demo business customer: email magic link → browse → add quantities → checkout → order confirmation → dashboard.
3. Administrator: admin workspace → review overview → change pricing/configuration → see storefront impact.

## Functional requirements

- Public pages: home, about, vision, contact, catalogue, product detail, privacy, terms.
- Business registration with RHF/Zod validation, shop photo field, and simulated pending approval.
- Passwordless email magic-link authentication; no password collection or storage.
- Twenty deterministic sample products with SKU, imagery, stock, MOQ, UOM, packaging, categories, and pricing slabs.
- Search, category/price filters, sorting, grid/list views, product quantity selection, and cart persistence.
- Pricing engine supporting percentage/fixed slabs, customer overrides, MOQ rules, savings, and next-tier guidance.
- Quantity-based transport fees and configurable payment methods.
- Checkout wizard for business verification, pickup or transport, cash/bank/card payments, review, and confirmation.
- Card surcharge of 3.5% only for card payments; integer minor-unit calculations.
- Customer dashboard with profile, orders, payment/fulfilment state, invoices, addresses, and reorder.
- Admin workspace with overview, businesses, products, pricing, fulfilment, orders, and reset-demo action.
- Responsive, keyboard-accessible, loading/empty/error/success states.

## Non-goals and safety

- No production authentication, real payment processing, real password storage, or sensitive document storage.
- No backend API or live inventory synchronization.
- Image URLs are presentation assets; uploaded shop imagery is held in browser state only.

## Acceptance criteria

The prototype runs with `pnpm install && pnpm dev`, builds with `pnpm build`, exposes working navigation, supports all three payment paths and both fulfilment paths, persists demo state locally, and has unit/E2E coverage for the core business rules and customer journey.
