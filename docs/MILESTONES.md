# Milestone log

Each milestone is built, tested and approved before the next one starts.

## Milestone 0: audit and plan

The starter pack held the product documents, a dashboard mockup and a minimal React scaffold. It had no lint, format or test configuration, unpinned (`latest`) dependencies and a `tsconfig.node.json` that nothing referenced.

Scope is a teaching companion for the Inpulse 300 MK2 and DJUCED Free Edition, with no DJUCED or controller connection. The practice library never holds more than four tracks.

Main risks:

- MK2 control mappings and Free Edition limits must be checked against the official sources before any lesson or controller text is written (Milestones 3 and 4).
- The four-track limit must hold in the data layer as well as the screen (Milestone 5).

## Milestone 1: foundation (awaiting approval)

Built: Vite, React and strict TypeScript; linting, formatting and tests; design tokens; all routes; navigation for laptop, tablet and phone; error screens; visible keyboard focus and a skip link. Sections that belong to later milestones say so instead of showing sample content.

Decisions:

- **Hash addresses** (`#/learn`). GitHub Pages cannot redirect unknown addresses to the app, so normal paths would break on refresh. Together with relative asset paths, the build works under any repository name.
- **TypeScript 6.0**, because typescript-eslint does not support version 7 yet.
- **`react-router`** replaces `react-router-dom`, which has no version 8 release.
- **Lighter secondary text** (`#b9b5ad`), because the specified `#8a8a8a` misses WCAG AA contrast on raised panels.
- **`MAX_PRACTICE_TRACKS`** lives in `src/config/product.ts` as the only definition of the limit.
- **Fonts are bundled**, so the app makes no outside requests.

Combining with the Drums app later: `AppRoutes` does not create its own router, so another React app can mount it beside its own routes. Nothing else has been built for this yet.
