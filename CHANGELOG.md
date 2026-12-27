# Changelog
Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [2.0.0] - 2026-12-27 (`rss-angular-routes`)
### Adicionado
- **Guia Interativo Avançado de Angular 21 Router** com 7 módulos práticos, explicações detalhadas e snippets copiáveis (`CodeSnippet`):
  - **Visão Geral (`/overview`):** arquitetura moderna de `provideRouter()` (`withComponentInputBinding`, `withViewTransitions`, `withInMemoryScrolling`, `withRouterConfig`, `withPreloading`).
  - **Navegação & Lazy Loading (`/navigation`):** laboratório comparando `routerLink`, `Router.navigate`, `queryParamsHandling: 'merge' | 'preserve'`, `replaceUrl` e `loadComponent` / `loadChildren` standalone.
  - **Parâmetros & Input Binding (`/params/:id` + rota filha `/details`):** comparativo lado a lado entre Signal `input()` (`withComponentInputBinding` + `booleanAttribute` + `route.data`) e `ActivatedRoute` (RxJS + `toSignal`), com `paramsInheritanceStrategy: 'always'`.
  - **Guards Funcionais (`/guards`):** sandbox interativo persistido via `@rssbr/state-store` testando `canActivate` (`UrlTree`), `canDeactivate` (formulário com alterações não salvas) e `canMatch` (dois componentes diferentes na mesma URL `/guards/feature` via feature flag).
  - **Resolvers & TitleStrategy (`/resolvers/:id`):** `ResolveFn` com latência configurável, barra de progresso global via `Router.events` e `CustomTitleStrategy` atualizando `document.title`.
  - **Auxiliary / Named Outlet (`(inspector:telemetry)`):** painel lateral controlado pela URL exibindo telemetria ao vivo do ciclo de vida do Router.
  - **Wildcard 404 (`**`):** tratamento de URLs inválidas com explicação de SPA fallback no GitHub Pages.
- **Identidade Visual RSS Dev:** paleta Cobalto → Ciano → Esmeralda, tema Escuro/Claro persistido entre abas (`ThemeService`), logo vetorial (`public/img/logo-routes.svg`) e favicon SVG.
- **Qualidade & CI/CD:** ESLint strict, Prettier, Vitest + V8 coverage, workflows `.github/workflows/ci.yml` e `.github/workflows/deploy-demo.yml` na branch `master`, `LICENSE` (MIT) e documentação bilíngue (EN / PT-BR).

### Alterado
- Projeto renomeado de `angular-routes-complete-example` para **`rss-angular-routes`** e migrado completamente de **Angular 16 (NgModules + Karma/Jasmine)** para **Angular 21 (Standalone + Signals + Vitest)**.
