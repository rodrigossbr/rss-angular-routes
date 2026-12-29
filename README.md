<div align="center">
  <img src="./public/img/logo-with-name.svg" alt="RSS Angular Routes" width="240" />
  <h1>RSS Angular Routes</h1>
  <p><strong>Interactive Advanced Angular 21 Router Guide — Standalone Lazy Loading, Signal <code>input()</code> Binding, View Transitions, Functional Guards (<code>canActivate</code>, <code>canDeactivate</code>, <code>canMatch</code>), <code>ResolveFn</code>, <code>TitleStrategy</code> &amp; Named Outlets</strong></p>

  <p><a href="./README.pt-br.md">Leia em Português (PT-BR)</a></p>

  [![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0284c7?style=flat-square&logo=githubpages&logoColor=white)](https://rodrigossbr.github.io/rss-angular-routes/?lang=en)
  [![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular&logoColor=white)](https://angular.dev/)
  [![@rssbr/state-store](https://img.shields.io/badge/npm-@rssbr/state--store-cb3837?style=flat-square&logo=npm)](https://www.npmjs.com/package/@rssbr/state-store)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.9%20Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Vitest](https://img.shields.io/badge/Vitest-4-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
  [![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](./LICENSE)
</div>

---

> [!IMPORTANT]
> **About this project:** A hands-on reference guide and live interactive playground covering modern **Angular 21 Router** patterns in production — 100% standalone (zero NgModules), Signals-first, with copyable code snippets and real-time `Router.events` telemetry.

---

## 🧭 Angular Router Navigation Lifecycle

Every navigation inside this app is tracked live via `RouterTelemetryService` (open the **Named Outlet** drawer in the top navbar to inspect each phase in milliseconds):

```mermaid
flowchart LR
  A["NavigationStart"] --> B["canMatch (lazy chunks)"]
  B --> C["canDeactivate / canActivate"]
  C --> D["ResolveStart -> ResolveFn -> ResolveEnd"]
  D --> E["Activate Component + input() Binding"]
  E --> F["TitleStrategy + View Transition"]
  F --> G["NavigationEnd"]
```

---

## 📚 Modules Covered in the Interactive Guide

| Route | Topic | What You Can Test Live |
| :--- | :--- | :--- |
| `/overview` | **Modern `provideRouter()`** | Tree-shakeable features: `withComponentInputBinding`, `withViewTransitions`, `withInMemoryScrolling`, `withRouterConfig({ paramsInheritanceStrategy: 'always' })`, `withPreloading(PreloadAllModules)`. |
| `/navigation` | **Declarative, Programmatic & Lazy Loading** | `routerLink` + `routerLinkActive` vs `Router.navigate()`, `queryParamsHandling` (`merge` / `preserve`), `replaceUrl`, `loadComponent` & standalone `loadChildren`. |
| `/params/:id` + `/details` | **Signal `input()` vs `ActivatedRoute`** | Side-by-side comparison of `withComponentInputBinding()` (`:id`, `?currency`, `booleanAttribute`, `route.data`) vs `ActivatedRoute` + `toSignal()`, plus child route param inheritance. |
| `/guards` | **Functional Guards Sandbox** | Persistent sandbox (`@rssbr/state-store`) testing **`canActivate`** (`UrlTree`), **`canDeactivate`** (dirty Reactive Form protection), and **`canMatch`** (2 different lazy components sharing `/guards/feature` via feature flag!). |
| `/resolvers/:id` | **`ResolveFn` & `TitleStrategy`** | Configurable async latency (`150ms` / `450ms` / `900ms`), global top progress bar, resolved data bound directly to Signal `input()`, and automatic `document.title` formatting. |
| `(inspector:telemetry)` | **Auxiliary / Named Outlets** | Independent `<router-outlet name="inspector" />` slide-over drawer controlled purely by the URL while navigating primary routes. |
| `/**` | **Wildcard 404 & SPA Fallback** | Captures unmatched URLs (`first-match wins`) and includes GitHub Pages `404.html` + `.nojekyll` deployment setup. |

---

## 🚀 Quick Start

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## 🧪 Quality & Builds

```bash
npm run format:check   # Prettier formatting check
npm run lint           # Strict ESLint (typescript-eslint + angular-eslint)
npm run test:coverage  # Vitest unit tests with V8 coverage
npm run build          # Production build
npm run build:gh-pages # GitHub Pages build (--base-href /rss-angular-routes/)
```

<div align="center">
  <hr>
  <p>Developed with 💻 and ☕ by <strong>Rodrigo S. Santos</strong></p>
  <img src="https://img.shields.io/badge/Location-Imbé%2C%20RS-blue?style=flat-square&logo=googlemaps&logoColor=white" alt="Location">
  <a href="mailto:rodrigoss.br%40gmail.com" target="_blank">
    <img src="https://img.shields.io/badge/Email-rodrigoss.br%40gmail.com-green?style=flat-square&logo=gmail&logoColor=white" alt="Email">
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square&logo=opensourceinitiative&logoColor=white" alt="License: MIT">
  </a>
  <p>© 2026 All rights reserved.</p>
</div>
