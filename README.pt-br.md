<div align="center">
  <img src="./public/img/logo-with-name.png" alt="RSS Angular Routes" width="240" />
  <h1>RSS Angular Routes</h1>
  <p><strong>Guia Interativo Avançado de Angular 21 Router — Lazy Loading Standalone, Signal <code>input()</code> Binding, View Transitions, Guards Funcionais (<code>canActivate</code>, <code>canDeactivate</code>, <code>canMatch</code>), <code>ResolveFn</code>, <code>TitleStrategy</code> e Named Outlets</strong></p>

  <p><a href="./README.md">Read in English</a></p>

  [![Demo ao Vivo](https://img.shields.io/badge/Demo%20ao%20Vivo-GitHub%20Pages-0284c7?style=flat-square&logo=githubpages&logoColor=white)](https://rodrigossbr.github.io/rss-angular-routes/?lang=pt)
  [![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular&logoColor=white)](https://angular.dev/)
  [![@rssbr/state-store](https://img.shields.io/badge/npm-@rssbr/state--store-cb3837?style=flat-square&logo=npm)](https://www.npmjs.com/package/@rssbr/state-store)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.9%20Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Vitest](https://img.shields.io/badge/Vitest-4-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
  [![Licença](https://img.shields.io/badge/Licen%C3%A7a-MIT-yellow.svg?style=flat-square)](./LICENSE)
</div>

---

> [!IMPORTANT]
> **Sobre este projeto:** Guia prático e playground interativo cobrindo todos os recursos modernos e avançados do **Angular 21 Router** em produção — 100% standalone (sem NgModules), orientado a Signals, com trechos de código copiáveis e telemetria ao vivo de `Router.events`.

---

## 🧭 Ciclo de Vida de uma Navegação no Angular Router

Cada navegação nesta aplicação é capturada em tempo real pelo `RouterTelemetryService` (clique em **Named Outlet** na barra superior para acompanhar cada etapa em milissegundos):

```mermaid
flowchart LR
  A["NavigationStart"] --> B["canMatch (chunks lazy)"]
  B --> C["canDeactivate / canActivate"]
  C --> D["ResolveStart -> ResolveFn -> ResolveEnd"]
  D --> E["Ativação + Signal input() Binding"]
  E --> F["TitleStrategy + View Transition"]
  F --> G["NavigationEnd"]
```

---

## 📚 Módulos do Guia Interativo

| Rota | Tópico | O que você testa ao vivo |
| :--- | :--- | :--- |
| `/overview` | **`provideRouter()` Moderno** | Features tree-shakeable: `withComponentInputBinding`, `withViewTransitions`, `withInMemoryScrolling`, `withRouterConfig({ paramsInheritanceStrategy: 'always' })`, `withPreloading(PreloadAllModules)`. |
| `/navigation` | **Navegação Declarativa, Programática & Lazy Loading** | `routerLink` + `routerLinkActive` vs `Router.navigate()`, `queryParamsHandling` (`merge` / `preserve`), `replaceUrl`, `loadComponent` e `loadChildren` standalone. |
| `/params/:id` + `/details` | **Signal `input()` vs `ActivatedRoute`** | Comparativo lado a lado entre `withComponentInputBinding()` (`:id`, `?currency`, `booleanAttribute`, `route.data`) e `ActivatedRoute` + `toSignal()`, além de herança de parâmetros em rotas filhas. |
| `/guards` | **Sandbox de Guards Funcionais** | Painel interativo (`@rssbr/state-store`) testando **`canActivate`** (`UrlTree`), **`canDeactivate`** (proteção de formulário com alterações não salvas) e **`canMatch`** (2 componentes lazy diferentes na mesma URL `/guards/feature` via feature flag!). |
| `/resolvers/:id` | **`ResolveFn` & `TitleStrategy`** | Latência assíncrona configurável (`150ms` / `450ms` / `900ms`), barra de progresso global, dados resolvidos direto no Signal `input()` e atualização automática de `document.title`. |
| `(inspector:telemetry)` | **Auxiliary / Named Outlets** | Painel lateral independente `<router-outlet name="inspector" />` controlado 100% pela URL enquanto você navega pelas rotas principais. |
| `/**` | **Wildcard 404 & SPA Fallback** | Captura URLs inexistentes (`first-match wins`) e demonstra o setup de `404.html` + `.nojekyll` para GitHub Pages. |

---

## 🚀 Executando Localmente

```bash
npm install
npm start
```

Acesse `http://localhost:4200`.

## 🧪 Qualidade e Builds

```bash
npm run format:check   # Verificação de formatação Prettier
npm run lint           # ESLint estrito (typescript-eslint + angular-eslint)
npm run test:coverage  # Testes unitários Vitest com cobertura V8
npm run build          # Build de produção
npm run build:gh-pages # Build para GitHub Pages (--base-href /rss-angular-routes/)
```

<div align="center">
  <hr>
  <p>Desenvolvido com 💻 e ☕ por <strong>Rodrigo S. Santos</strong></p>
  <img src="https://img.shields.io/badge/Local-Imbé%2C%20RS-blue?style=flat-square&logo=googlemaps&logoColor=white" alt="Local">
  <a href="mailto:rodrigoss.br%40gmail.com" target="_blank">
    <img src="https://img.shields.io/badge/Email-rodrigoss.br%40gmail.com-green?style=flat-square&logo=gmail&logoColor=white" alt="Email">
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/Licen%C3%A7a-MIT-yellow?style=flat-square&logo=opensourceinitiative&logoColor=white" alt="Licença: MIT">
  </a>
  <p>© 2026 Todos os direitos reservados.</p>
</div>
