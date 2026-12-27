export interface CatalogProduct {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly priceBrl: number;
  readonly priceUsd: number;
  readonly summary: string;
  readonly specs: readonly string[];
}

export const CATALOG_PRODUCTS: readonly CatalogProduct[] = [
  {
    id: '1',
    name: 'Kit Arquitetura Angular 21',
    category: 'Frontend',
    priceBrl: 189.9,
    priceUsd: 34.9,
    summary: 'Guia completo de Standalone Components, Signals, Control Flow e Router avançado.',
    specs: ['Standalone First', 'withComponentInputBinding', 'Vitest + V8', 'SSR-Safe'],
  },
  {
    id: '2',
    name: 'Pack @rssbr/state-store + @rssbr/audio',
    category: 'Open-Source',
    priceBrl: 0,
    priceUsd: 0,
    summary: 'Bibliotecas Angular 100% testadas sob o escopo @rssbr/* com Signals e zero bloat.',
    specs: ['100% Test Coverage', 'Cross-Tab Sync', 'Web Audio Synth', 'APF Bundle'],
  },
  {
    id: '3',
    name: 'Starter Enterprise OIDC + RBAC',
    category: 'Segurança',
    priceBrl: 249.0,
    priceUsd: 45.0,
    summary: 'Integração completa Angular 21 + Keycloak 26 com PKCE S256, Silent SSO e Guards.',
    specs: ['PKCE S256', 'roleGuard + 403', 'Bearer Interceptor', 'Cloud Run Ready'],
  },
];
