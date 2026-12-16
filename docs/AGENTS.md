# TradeSupply Engineering Guidelines

- Use pnpm for dependency management and scripts.
- Keep domain calculations in services, not React components.
- Use strict TypeScript; do not use `any` for convenience.
- Treat local storage as demo-only and never persist passwords, card data, or uploaded documents.
- Preserve accessible labels, focus states, semantic headings, and keyboard navigation.
- Every new business rule needs a unit test; every important journey needs a browser test or documented environment limitation.
- Run `pnpm typecheck`, `pnpm test`, and `pnpm build` before claiming a phase is complete.
- Keep UI copy explicit about simulated authentication and payment behavior.
