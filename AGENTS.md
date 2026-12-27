# AGENTS.md — rss-angular-routes

Stack: Angular 21 (`@angular/core@^21.2.4`), `@rssbr/state-store@^2.0.2`, TypeScript 5.9 (strict), SCSS, Vitest 4 + V8 coverage, ESLint 10 strict + Prettier.

## Angular v21 Rules
- Standalone components only, explicit `changeDetection: ChangeDetectionStrategy.OnPush`, Signals (`signal()`, `computed()`, `input()`), `inject()`, `@if`/`@for`, `NgOptimizedImage`, lazy-loaded standalone routes (`loadComponent` / `loadChildren`), strict TypeScript (no `any`).
- Place every tested unit in its own dedicated folder.
- Keep helper logic as private class methods inside services.
- Validate after edits: `npm run format:check && npm run lint && npm run test:coverage && npm run build && npm run build:gh-pages`.
