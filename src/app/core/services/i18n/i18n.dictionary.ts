export type AppLang = 'pt' | 'en';

export interface OverviewModuleEntry {
  readonly key: string;
  readonly title: string;
  readonly badge: string;
  readonly route: string;
  readonly description: string;
}

export interface ProductTranslation {
  readonly name: string;
  readonly category: string;
  readonly summary: string;
  readonly specs: readonly string[];
}

export interface RoutesDictionary {
  readonly langToggleAria: string;
  readonly langToggleTitle: string;
  readonly shell: {
    readonly loadingRouteAria: string;
    readonly toggleMenuAria: string;
    readonly urlBarTitle: string;
    readonly namedOutletTitle: string;
    readonly themeToLight: string;
    readonly themeToDark: string;
    readonly sidebarAria: string;
    readonly interactiveGuide: string;
    readonly activeTitleStrategy: string;
    readonly allRightsReserved: string;
    readonly developedBy: string;
    readonly angularDocs: string;
    readonly nav: {
      readonly overview: string;
      readonly navigation: string;
      readonly params: string;
      readonly guards: string;
      readonly resolvers: string;
      readonly notFound: string;
    };
  };
  readonly snippet: {
    readonly copy: string;
    readonly copied: string;
  };
  readonly routeTitles: Readonly<Record<string, string | undefined>>;
  readonly telemetry: {
    readonly triggerPrefix: string;
    readonly guardsStart: string;
    readonly guardsApproved: string;
    readonly guardsBlocked: string;
    readonly resolveStart: string;
    readonly resolveEnd: string;
    readonly navEndPrefix: string;
    readonly navCancelled: string;
    readonly navError: string;
  };
  readonly guardsMessages: {
    readonly unauthenticated: string;
    readonly wrongRolePrefix: string;
    readonly wrongRoleRequired: string;
    readonly wrongRoleCurrent: string;
  };
  readonly products: Readonly<Record<string, ProductTranslation | undefined>>;
  readonly overview: {
    readonly badge: string;
    readonly descriptionBefore: string;
    readonly descriptionMiddle: string;
    readonly descriptionAfter: string;
    readonly startModuleBtn: string;
    readonly openOutletBtn: string;
    readonly testOutletBtn: string;
    readonly exploreModuleBtn: string;
    readonly featuresTitleBefore: string;
    readonly featuresTitleAfter: string;
    readonly featuresSubtitleBefore: string;
    readonly featuresSubtitleMiddle: string;
    readonly featuresSubtitleAfter: string;
    readonly modules: readonly OverviewModuleEntry[];
    readonly bootstrapSnippet: string;
  };
  readonly navigation: {
    readonly title: string;
    readonly descBefore: string;
    readonly descMiddle1: string;
    readonly descMiddle2: string;
    readonly descMiddle3: string;
    readonly descMiddle4: string;
    readonly descAfter: string;
    readonly declarativeTitle: string;
    readonly declarativeSubtitleBefore: string;
    readonly declarativeSubtitleAfter: string;
    readonly recommendedForLinks: string;
    readonly product1Btn: string;
    readonly product2Btn: string;
    readonly product3Btn: string;
    readonly declarativeSnippetTitle: string;
    readonly declarativeSnippet: string;
    readonly programmaticTitle: string;
    readonly programmaticSubtitleBefore: string;
    readonly programmaticSubtitleMiddle: string;
    readonly programmaticSubtitleAfter: string;
    readonly imperativeBadge: string;
    readonly clearBtn: string;
    readonly goToProduct3Btn: string;
    readonly urlStateLabel: string;
    readonly noneValue: string;
    readonly programmaticSnippetTitle: string;
    readonly programmaticSnippet: string;
    readonly lazyTitle: string;
    readonly lazySubtitleBefore: string;
    readonly lazySubtitleAfter: string;
    readonly lazySnippet: string;
  };
  readonly params: {
    readonly titleBefore: string;
    readonly titleMiddle: string;
    readonly descBefore: string;
    readonly descMiddle1: string;
    readonly descMiddle2: string;
    readonly descMiddle3: string;
    readonly descMiddle4: string;
    readonly descMiddle5: string;
    readonly descAfter: string;
    readonly defaultSectionLabel: string;
    readonly routeDataSectionLabel: string;
    readonly controlsTitle: string;
    readonly controlsSubtitleBefore: string;
    readonly controlsSubtitleAfter: string;
    readonly productPrefix: string;
    readonly toggleCurrencyPrefix: string;
    readonly openChildBtn: string;
    readonly mockDataBadge: string;
    readonly approachATitle: string;
    readonly approachASubtitleBefore: string;
    readonly approachASubtitleAfter: string;
    readonly recommendedBadge: string;
    readonly approachBTitle: string;
    readonly approachBSubtitleBefore: string;
    readonly approachBSubtitleMiddle: string;
    readonly approachBSubtitleAfter: string;
    readonly noneValue: string;
    readonly activatedRouteSnippetTitle: string;
    readonly inputBindingSnippet: string;
    readonly activatedRouteSnippet: string;
    readonly childBadge: string;
    readonly childTitlePrefix: string;
    readonly childDescBefore: string;
    readonly childDescMiddle: string;
    readonly childDescAfter: string;
    readonly closeDetailsBtn: string;
  };
  readonly guards: {
    readonly titleBefore: string;
    readonly titleAnd: string;
    readonly descBefore: string;
    readonly descMiddle: string;
    readonly descAfter: string;
    readonly controlTitle: string;
    readonly controlSubtitle: string;
    readonly authenticated: string;
    readonly loggedOut: string;
    readonly sessionLabel: string;
    readonly simulateLogout: string;
    readonly simulateLogin: string;
    readonly activeRoleLabel: string;
    readonly betaFlagLabel: string;
    readonly betaOn: string;
    readonly betaOff: string;
    readonly guardBlockedPrefix: string;
    readonly testCanActivateBtn: string;
    readonly testCanDeactivateBtn: string;
    readonly testCanMatchBtn: string;
    readonly canMatchCardTitle: string;
    readonly canMatchCardSubtitleBefore: string;
    readonly canMatchCardSubtitleMiddle1: string;
    readonly canMatchCardSubtitleMiddle2: string;
    readonly canMatchCardSubtitleStrong: string;
    readonly canMatchCardSubtitleMiddle3: string;
    readonly canMatchCardSubtitleAfter: string;
    readonly canMatchSnippetTitle: string;
    readonly canMatchSnippet: string;
    readonly canActivateCardTitleMiddle: string;
    readonly canActivateCardSubtitleBefore: string;
    readonly canActivateCardSubtitleMiddle: string;
    readonly canActivateCardSubtitleAfter: string;
    readonly guardsSnippet: string;
    readonly protectedBadge: string;
    readonly protectedTitle: string;
    readonly protectedSubtitleBefore: string;
    readonly protectedSubtitleMiddle: string;
    readonly protectedSubtitleAfter: string;
    readonly betaBadge: string;
    readonly betaTitleBefore: string;
    readonly betaTitleMiddle: string;
    readonly betaSubtitleBefore: string;
    readonly betaSubtitleStrong: string;
    readonly betaSubtitleMiddle1: string;
    readonly betaSubtitleMiddle2: string;
    readonly betaSubtitleAfter: string;
    readonly stableBadge: string;
    readonly stableTitleBefore: string;
    readonly stableTitleMiddle: string;
    readonly stableSubtitleBefore: string;
    readonly stableSubtitleStrong: string;
    readonly stableSubtitleMiddle: string;
    readonly stableSubtitleAfter: string;
    readonly editorInitialValue: string;
    readonly editorDirtyBadge: string;
    readonly editorPristineBadge: string;
    readonly editorTitlePrefix: string;
    readonly editorSubtitleBefore: string;
    readonly editorSubtitleAfter: string;
    readonly editorFieldLabel: string;
    readonly editorBlockedPrefix: string;
    readonly editorBlockedAfter: string;
    readonly editorSavedMsg: string;
    readonly editorDiscardedMsg: string;
    readonly editorSaveBtn: string;
    readonly editorDiscardBtn: string;
  };
  readonly resolvers: {
    readonly titleBefore: string;
    readonly titleAnd: string;
    readonly descBefore: string;
    readonly descMiddle: string;
    readonly descAfter: string;
    readonly latencyTitlePrefix: string;
    readonly latencySubtitleBefore: string;
    readonly latencySubtitleMiddle: string;
    readonly latencySubtitleAfter: string;
    readonly latencyBtnPrefix: string;
    readonly resolveProductPrefix: string;
    readonly testNotFoundIdBtn: string;
    readonly resolvedHeaderBefore: string;
    readonly resolvedHeaderMiddle: string;
    readonly resolvedHeaderAfter: string;
    readonly mockDataBadge: string;
    readonly notFoundPrefix: string;
    readonly notFoundMiddle: string;
    readonly notFoundAfter: string;
    readonly cardATitleMiddle: string;
    readonly cardASubtitleBefore: string;
    readonly cardASubtitleMiddle: string;
    readonly cardASubtitleAfter: string;
    readonly cardBSubtitle: string;
    readonly resolverSnippet: string;
    readonly titleStrategySnippet: string;
  };
  readonly inspector: {
    readonly ariaLabel: string;
    readonly title: string;
    readonly closeBtn: string;
    readonly calloutBefore: string;
    readonly calloutMiddle: string;
    readonly calloutAfter: string;
    readonly activeUrl: string;
    readonly routerEventsPrefix: string;
    readonly clearBtn: string;
    readonly emptyLog: string;
  };
  readonly notFound: {
    readonly badge: string;
    readonly title: string;
    readonly descBefore: string;
    readonly descMiddle1: string;
    readonly descMiddle2: string;
    readonly descAfter: string;
    readonly deployTipTitle: string;
    readonly deployTipBefore: string;
    readonly deployTipMiddle1: string;
    readonly deployTipMiddle2: string;
    readonly deployTipMiddle3: string;
    readonly deployTipAfter: string;
    readonly backOverviewBtn: string;
    readonly goNavigationBtn: string;
    readonly wildcardSnippet: string;
  };
}

export const ROUTES_DICTIONARY: Readonly<Record<AppLang, RoutesDictionary>> = {
  pt: {
    langToggleAria: 'Alternar idioma para Inglês',
    langToggleTitle: 'Switch to English',
    shell: {
      loadingRouteAria: 'Carregando rota',
      toggleMenuAria: 'Alternar menu de tópicos',
      urlBarTitle: 'URL ativa no Router',
      namedOutletTitle: 'Abrir/fechar Named Outlet (inspector:telemetry) pela URL',
      themeToLight: 'Alternar para tema claro',
      themeToDark: 'Alternar para tema escuro',
      sidebarAria: 'Tópicos do guia',
      interactiveGuide: 'Guia Interativo',
      activeTitleStrategy: 'TitleStrategy Ativa',
      allRightsReserved: 'Todos os direitos reservados.',
      developedBy: 'Desenvolvido por',
      angularDocs: 'Docs Angular',
      nav: {
        overview: 'Visão Geral',
        navigation: 'Navegação & Lazy',
        params: 'Parâmetros & Binding',
        guards: 'Guards Funcionais',
        resolvers: 'Resolvers & Title',
        notFound: 'Testar Rota 404',
      },
    },
    snippet: {
      copy: 'Copiar',
      copied: 'Copiado!',
    },
    routeTitles: {},
    telemetry: {
      triggerPrefix: 'Trigger',
      guardsStart: 'Executando canMatch / canActivate / canDeactivate',
      guardsApproved: 'Aprovado pelos guards',
      guardsBlocked: 'Bloqueado por guard',
      resolveStart: 'Pré-carregando dados via ResolveFn',
      resolveEnd: 'Dados resolvidos antes da ativação',
      navEndPrefix: 'Concluída em',
      navCancelled: 'Navegação cancelada',
      navError: 'Erro durante a navegação',
    },
    guardsMessages: {
      unauthenticated:
        'canActivate bloqueou /guards/protected: ative "Usuário Autenticado" no painel de controle para liberar.',
      wrongRolePrefix: 'canActivate bloqueou /guards/protected: role',
      wrongRoleRequired: 'obrigatória',
      wrongRoleCurrent: 'atual',
    },
    products: {
      '1': {
        name: 'Notebook Dev Pro 16',
        category: 'Computadores',
        summary:
          'Item fictício de catálogo usado para demonstrar path params (:id), query params (?currency) e resolvers.',
        specs: ['32 GB RAM', 'SSD NVMe 1 TB', 'Tela 16 pol. QHD', 'Teclado Retroiluminado'],
      },
      '2': {
        name: 'Monitor Ultrawide 34 QHD',
        category: 'Monitores',
        summary:
          'Item fictício de catálogo usado para demonstrar atualização reativa sem recriar o componente.',
        specs: ['3440 × 1440 px', '144 Hz IPS', 'USB-C 90 W', 'Suporte Ergonômico'],
      },
      '3': {
        name: 'Teclado Mecânico Low-Profile',
        category: 'Periféricos',
        summary:
          'Item fictício de catálogo usado para testar herança de parâmetros na rota filha /details.',
        specs: ['Switches Táteis', 'Layout ABNT2', 'Bluetooth + USB-C', 'Chassi em Alumínio'],
      },
    },
    overview: {
      badge: 'Guia Interativo • Angular 21 Router',
      descriptionBefore:
        'Guia prático e detalhado demonstrando todas as formas modernas de configurar, proteger, resolver dados e depurar rotas no ',
      descriptionMiddle: ' — 100% standalone, com Signals, ',
      descriptionAfter: ' e telemetria ao vivo.',
      startModuleBtn: 'Começar pelo Módulo 1 →',
      openOutletBtn: 'Abrir Named Outlet (Telemetria)',
      testOutletBtn: 'Testar Named Outlet →',
      exploreModuleBtn: 'Explorar Módulo →',
      featuresTitleBefore: 'Features do ',
      featuresTitleAfter: ' ativas nesta aplicação',
      featuresSubtitleBefore: 'Em Angular moderno, substituímos ',
      featuresSubtitleMiddle: ' por features tree-shakeable passadas diretamente ao ',
      featuresSubtitleAfter: '.',
      modules: [
        {
          key: 'navigation',
          title: 'Navegação & Lazy Loading',
          badge: 'loadComponent / loadChildren',
          route: '/navigation',
          description:
            'Compare routerLink, Router.navigate, queryParamsHandling (merge/preserve), replaceUrl e carregamento sob demanda sem NgModules.',
        },
        {
          key: 'params',
          title: 'Parâmetros & Input Binding',
          badge: 'withComponentInputBinding',
          route: '/params/1',
          description:
            'Veja lado a lado Signal input() recebendo :id, ?queryParams e data versus ActivatedRoute reativo, além de herança de parâmetros em rotas filhas.',
        },
        {
          key: 'guards',
          title: 'Guards Funcionais',
          badge: 'canActivate • canDeactivate • canMatch',
          route: '/guards',
          description:
            'Sandbox interativo testando bloqueio de acesso, proteção de formulários não salvos e troca dinâmica de componente na mesma URL via canMatch.',
        },
        {
          key: 'resolvers',
          title: 'Resolvers & TitleStrategy',
          badge: 'ResolveFn + TitleStrategy',
          route: '/resolvers/1',
          description:
            'Pré-carregamento assíncrono de dados com barra de progresso global no Router e atualização automática de document.title.',
        },
        {
          key: 'outlet',
          title: 'Auxiliary / Named Outlets',
          badge: '(inspector:telemetry)',
          route: '/overview',
          description:
            'Abra e feche o inspetor de eventos do Router diretamente pela URL sem perder ou recarregar a rota principal.',
        },
        {
          key: 'not-found',
          title: 'Rota Wildcard 404',
          badge: "path: '**'",
          route: '/pagina-que-nao-existe',
          description:
            'Captura segura de URLs inválidas com preservação da rota tentada e fallback SPA configurado para GitHub Pages (404.html).',
        },
      ],
      bootstrapSnippet: `provideRouter(
  routes,
  withComponentInputBinding(),               // Vincula :params, ?query, data e resolve a input() Signals
  withViewTransitions(),                     // Transições suaves nativas via View Transitions API
  withInMemoryScrolling({
    scrollPositionRestoration: 'enabled',    // Restaura scroll ao voltar no histórico
    anchorScrolling: 'enabled',              // Suporte nativo a #fragmentos
  }),
  withRouterConfig({
    paramsInheritanceStrategy: 'always',     // Rotas filhas herdam :params dos pais
  }),
  withPreloading(PreloadAllModules),         // Pré-carrega chunks lazy em segundo plano
)`,
    },
    navigation: {
      title: 'Navegação Declarativa, Programática & Lazy Loading',
      descBefore: 'Entenda quando usar ',
      descMiddle1: ' no template vs. ',
      descMiddle2: ' no TypeScript, como preservar ou mesclar ',
      descMiddle3: ' e como substituir antigos ',
      descMiddle4: ' por ',
      descAfter: '.',
      declarativeTitle: '1. Navegação Declarativa',
      declarativeSubtitleBefore:
        'Preferida para menus, cards e botões de link: preserva acessibilidade nativa (',
      declarativeSubtitleAfter: ', abrir em nova aba, clique do meio e SEO).',
      recommendedForLinks: 'Recomendado para Links',
      product1Btn: 'Produto #1 (BRL)',
      product2Btn: 'Produto #2 (USD + #specs)',
      product3Btn: 'Produto #3 via Resolver',
      declarativeSnippetTitle: 'Template Declarativo',
      declarativeSnippet: `<!-- Link declarativo com queryParams, fragment e classe ativa -->
<a
  [routerLink]="['/params', 2]"
  [queryParams]="{ currency: 'USD', highlight: true }"
  fragment="specs"
  routerLinkActive="active-link"
  [routerLinkActiveOptions]="{ exact: false }"
>
  Ver Produto #2 em USD
</a>`,
      programmaticTitle: '2. Navegação Programática',
      programmaticSubtitleBefore:
        'Ideal após ações assíncronas (submit, login, filtros dinâmicos). Teste abaixo o ',
      programmaticSubtitleMiddle: ' e ',
      programmaticSubtitleAfter: ':',
      imperativeBadge: 'Imperativo',
      clearBtn: 'Limpar (replaceUrl: true)',
      goToProduct3Btn: 'Ir para /params/3 →',
      urlStateLabel: 'Estado atual da URL nesta página:',
      noneValue: 'nenhum',
      programmaticSnippetTitle: 'TypeScript Programático',
      programmaticSnippet: `// Navegação programática com merge de queryParams sem perder filtros atuais
await this.router.navigate([], {
  relativeTo: this.route,
  queryParams: { sort: 'price', page: 2 },
  queryParamsHandling: 'merge', // 'merge' mantém parâmetros antigos; 'preserve' ignora novos
  replaceUrl: false,            // true substitui a entrada atual do histórico
});`,
      lazyTitle: '3. Lazy Loading Moderno (Sem NgModules) & Preloading',
      lazySubtitleBefore: 'Cada rota deste guia é um chunk JavaScript isolado. Com ',
      lazySubtitleAfter:
        ', o bundle inicial fica enxuto e os demais módulos são pré-carregados em background após o primeiro render.',
      lazySnippet: `// 1. Lazy loading de um único componente standalone (mais comum)
{
  path: 'navigation',
  loadComponent: () => import('./pages/navigation-guide/navigation-guide').then((m) => m.NavigationGuide),
}

// 2. Lazy loading de um conjunto inteiro de rotas standalone (substitui NgModules!)
{
  path: 'params',
  loadChildren: () => import('./pages/params-guide/params.routes').then((m) => m.PARAMS_ROUTES),
}`,
    },
    params: {
      titleBefore: 'Parâmetros: Signal ',
      titleMiddle: ' vs. ',
      descBefore: 'Com ',
      descMiddle1: ', path params (',
      descMiddle2: '), query params (',
      descMiddle3: '), ',
      descMiddle4: ' e ',
      descMiddle5: ' viram Signal ',
      descAfter: 's diretamente — eliminando boilerplate de subscrições.',
      defaultSectionLabel: 'loadChildren Standalone',
      routeDataSectionLabel: 'Catálogo de Produtos (route.data)',
      controlsTitle: 'Controles Interativos da URL',
      controlsSubtitleBefore: 'Troque o produto, a moeda, o destaque e abra a rota filha ',
      controlsSubtitleAfter:
        ' para ver os dois mecanismos reagindo em tempo real sem recriar o componente.',
      productPrefix: 'Produto',
      toggleCurrencyPrefix: 'Alternar Moeda',
      openChildBtn: 'Abrir Rota Filha /details →',
      mockDataBadge: 'Dados Fictícios de Exemplo',
      approachATitle: 'Abordagem A:',
      approachASubtitleBefore: 'Zero dependência do ',
      approachASubtitleAfter: ' no componente',
      recommendedBadge: 'Recomendado',
      approachBTitle: 'Abordagem B:',
      approachBSubtitleBefore: 'Útil para ',
      approachBSubtitleMiddle: ', ',
      approachBSubtitleAfter: ' ou árvore de rotas',
      noneValue: 'nenhum',
      activatedRouteSnippetTitle: 'ActivatedRoute Reativo',
      inputBindingSnippet: `// Com withComponentInputBinding() no provideRouter():
// :id (path), ?currency (query), ?highlight (transform) e sectionLabel (route.data)
export class ParamsGuide {
  public readonly id = input.required<string>();
  public readonly currency = input<string>('BRL');
  public readonly highlight = input(false, { transform: booleanAttribute });
  public readonly sectionLabel = input<string>('');
}`,
      activatedRouteSnippet: `// Via ActivatedRoute (RxJS -> Signal) para compor pipelines ou ler fragment:
private readonly route = inject(ActivatedRoute);

protected readonly routeId = toSignal(
  this.route.paramMap.pipe(map((p) => p.get('id') ?? '')),
  { initialValue: '' },
);`,
      childBadge: "Rota Filha Aninhada (paramsInheritanceStrategy: 'always')",
      childTitlePrefix: 'Detalhes de',
      childDescBefore: 'Este componente filho recebeu ',
      childDescMiddle: ' diretamente via ',
      childDescAfter: ' herdado da rota pai ',
      closeDetailsBtn: 'Fechar Detalhes',
    },
    guards: {
      titleBefore: 'Guards Funcionais:',
      titleAnd: ' & ',
      descBefore:
        'Em Angular 21, guards baseados em classes foram substituídos por funções puras com ',
      descMiddle: '. Altere as chaves do sandbox abaixo (persistidas via ',
      descAfter: ') e teste os 3 tipos de guard ao vivo!',
      controlTitle: 'Painel de Controle do Sandbox',
      controlSubtitle:
        'Modifique autenticação, role e feature flag antes de clicar nas rotas filhas abaixo',
      authenticated: 'Autenticado',
      loggedOut: 'Deslogado',
      sessionLabel: 'Sessão',
      simulateLogout: 'Simular Deslogado',
      simulateLogin: 'Simular Autenticado',
      activeRoleLabel: 'Role Ativa',
      betaFlagLabel: 'Feature Flag Beta',
      betaOn: 'ATIVO (v2)',
      betaOff: 'DESATIVADO (v1)',
      guardBlockedPrefix: 'Bloqueio de Guard:',
      testCanActivateBtn: 'Testar canActivate (/guards/protected)',
      testCanDeactivateBtn: 'Testar canDeactivate (/guards/editor)',
      testCanMatchBtn: 'Testar canMatch (/guards/feature)',
      canMatchCardTitle: 'na prática (mesma URL, chunks diferentes)',
      canMatchCardSubtitleBefore: 'Diferente do ',
      canMatchCardSubtitleMiddle1: ', quando ',
      canMatchCardSubtitleMiddle2: ' retorna ',
      canMatchCardSubtitleStrong: 'nem é baixado',
      canMatchCardSubtitleMiddle3: ' e o Router tenta a próxima rota com o mesmo ',
      canMatchCardSubtitleAfter: '.',
      canMatchSnippetTitle: 'Feature Flag com canMatch',
      canMatchSnippet: `// Duas rotas com o MESMO path ('feature') diferenciadas por canMatch!
{
  path: 'feature',
  canMatch: [featureFlagGuard], // Se retornar false, o Angular pula o chunk e testa a próxima rota
  loadComponent: () => import('./feature-beta/feature-beta').then((m) => m.FeatureBeta),
},
{
  path: 'feature',
  loadComponent: () => import('./feature-stable/feature-stable').then((m) => m.FeatureStable),
}`,
      canActivateCardTitleMiddle: ' com ',
      canActivateCardSubtitleBefore: 'Sempre prefira retornar um ',
      canActivateCardSubtitleMiddle: ' em vez de chamar ',
      canActivateCardSubtitleAfter:
        ' dentro do guard — evita race conditions quando vários guards rodam em paralelo.',
      guardsSnippet: `// Guard funcional moderno (CanActivateFn) retornando UrlTree para redirecionamento seguro
export const demoAccessGuard: CanActivateFn = (route) => {
  const demoState = inject(RouterDemoStateService);
  const router = inject(Router);
  const requiredRole = route.data['requiredRole'] as DemoRole | undefined;

  if (!demoState.isAuthenticated() || (requiredRole && demoState.role() !== requiredRole)) {
    return router.createUrlTree(['/guards']);
  }
  return true;
};`,
      protectedBadge: 'canActivate: APROVADO',
      protectedTitle: 'Área Administrativa Liberada',
      protectedSubtitleBefore: 'O ',
      protectedSubtitleMiddle: ' validou ',
      protectedSubtitleAfter: ' antes de ativar esta rota.',
      betaBadge: 'canMatch = true • Versão Beta v2',
      betaTitleBefore: 'Componente ',
      betaTitleMiddle: ' carregado em ',
      betaSubtitleBefore: 'A feature flag está ',
      betaSubtitleStrong: 'ativa',
      betaSubtitleMiddle1: '. O ',
      betaSubtitleMiddle2: ' retornou ',
      betaSubtitleAfter:
        ' e o Router carregou o chunk lazy de FeatureBeta sem alterar a URL! Desative a flag no painel acima e clique em "Testar canMatch" para ver a versão estável na mesma URL.',
      stableBadge: 'canMatch = false • Versão Estável v1',
      stableTitleBefore: 'Componente ',
      stableTitleMiddle: ' carregado em ',
      stableSubtitleBefore: 'A feature flag Beta está ',
      stableSubtitleStrong: 'desativada',
      stableSubtitleMiddle: '. O ',
      stableSubtitleAfter:
        ' ignorou a rota Beta (sem nem baixar o chunk!) e caiu automaticamente neste componente estável na mesma URL.',
      editorInitialValue: 'Configuração inicial de rota',
      editorDirtyBadge: 'Dirty (Bloqueia saída)',
      editorPristineBadge: 'Pristine (Saída livre)',
      editorTitlePrefix: 'Editor Protegido por',
      editorSubtitleBefore:
        'Digite algo no campo abaixo e tente clicar em outra página no menu lateral — o ',
      editorSubtitleAfter: ' vai interceptar e impedir perda de dados!',
      editorFieldLabel: 'Anotações da rota',
      editorBlockedPrefix: 'Navegação bloqueada pelo',
      editorBlockedAfter: 'Salve ou descarte suas alterações antes de trocar de rota.',
      editorSavedMsg: 'Alterações salvas! Agora o canDeactivate permite sair da rota.',
      editorDiscardedMsg: 'Alterações descartadas! Navegação liberada.',
      editorSaveBtn: 'Salvar Alterações',
      editorDiscardBtn: 'Descartar',
    },
    resolvers: {
      titleBefore: 'Resolvers (',
      titleAnd: ') & ',
      descBefore:
        'Resolvers pré-carregam dados assíncronos antes de ativar o componente (acionando a barra de progresso no topo), enquanto ',
      descMiddle: ' padroniza automaticamente o ',
      descAfter: ' para SEO e acessibilidade.',
      latencyTitlePrefix: 'Teste de Latência do',
      latencySubtitleBefore:
        'Escolha a latência simulada e troque de produto: observe a barra de progresso animada no topo da tela e os eventos ',
      latencySubtitleMiddle: ' / ',
      latencySubtitleAfter: ' no Named Outlet!',
      latencyBtnPrefix: 'Latência',
      resolveProductPrefix: 'Resolver Produto',
      testNotFoundIdBtn: 'Testar ID Inexistente (#999)',
      resolvedHeaderBefore: 'Dado entregue pelo ',
      resolvedHeaderMiddle: ' direto no ',
      resolvedHeaderAfter: ':',
      mockDataBadge: 'Dados Fictícios de Exemplo',
      notFoundPrefix: 'Produto #',
      notFoundMiddle: ' não encontrado:',
      notFoundAfter: ' o resolver retornou null de forma segura sem quebrar a ativação da rota.',
      cardATitleMiddle: ' + ',
      cardASubtitleBefore: 'A chave definida em ',
      cardASubtitleMiddle: ' é injetada automaticamente no ',
      cardASubtitleAfter: ' de mesmo nome do componente.',
      cardBSubtitle: 'Título atual aplicado automaticamente:',
      resolverSnippet: `// 1. Resolver funcional (ResolveFn)
export const productDetailResolver: ResolveFn<CatalogProduct | null> = (route) => {
  const catalog = inject(ProductCatalogService);
  return catalog.fetchById(route.paramMap.get('id') ?? '1');
};

// 2. Na definição de rota + recebimento direto via Signal input()
{
  path: 'resolvers/:id',
  resolve: { resolvedProduct: productDetailResolver },
  loadComponent: () => import('./resolvers-guide').then((m) => m.ResolversGuide),
}`,
      titleStrategySnippet: `@Injectable({ providedIn: 'root' })
export class CustomTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);

  public override updateTitle(snapshot: RouterStateSnapshot): void {
    const routeTitle = this.buildTitle(snapshot);
    this.title.setTitle(routeTitle ? \`\${routeTitle} • RSS Angular Routes\` : 'RSS Angular Routes');
  }
}`,
    },
    inspector: {
      ariaLabel: 'Inspetor Named Outlet',
      title: 'Router Telemetry ao Vivo',
      closeBtn: 'Fechar ✕',
      calloutBefore: 'Este painel está renderizado em ',
      calloutMiddle: ' e controlado diretamente pela URL ',
      calloutAfter:
        '. Navegue pelas páginas ao lado e observe os eventos abaixo sem fechar este painel!',
      activeUrl: 'URL Ativa',
      routerEventsPrefix: 'Eventos do Router',
      clearBtn: 'Limpar',
      emptyLog: 'Navegue por alguma rota para capturar eventos do Angular Router.',
    },
    notFound: {
      badge: 'HTTP 404 • Rota Wildcard (**)',
      title: 'Rota não encontrada',
      descBefore: 'Nenhuma definição em ',
      descMiddle1: ' correspondeu ao caminho ',
      descMiddle2: '. O Angular seguiu a estratégia ',
      descAfter: ' e ativou a rota curinga ',
      deployTipTitle: 'Dica de Deploy no GitHub Pages:',
      deployTipBefore: 'para que acessos diretos (F5) em rotas SPA como ',
      deployTipMiddle1: ' não retornem 404 do servidor estático, o workflow copia ',
      deployTipMiddle2: ' para ',
      deployTipMiddle3: ' e cria ',
      deployTipAfter: '.',
      backOverviewBtn: '← Voltar para Visão Geral',
      goNavigationBtn: 'Ir para Navegação',
      wildcardSnippet: `// A rota wildcard ('**') DEVE ser sempre a última do array de rotas!
// O Angular avalia rotas na ordem declarada (first-match wins).
{
  path: '**',
  title: '404 • Rota não encontrada',
  loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
}`,
    },
  },
  en: {
    langToggleAria: 'Switch language to Portuguese',
    langToggleTitle: 'Mudar para Português',
    shell: {
      loadingRouteAria: 'Loading route',
      toggleMenuAria: 'Toggle topics menu',
      urlBarTitle: 'Active Router URL',
      namedOutletTitle: 'Toggle Named Outlet (inspector:telemetry) via URL',
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
      sidebarAria: 'Guide topics',
      interactiveGuide: 'Interactive Guide',
      activeTitleStrategy: 'Active TitleStrategy',
      allRightsReserved: 'All rights reserved.',
      developedBy: 'Developed by',
      angularDocs: 'Angular Docs',
      nav: {
        overview: 'Overview',
        navigation: 'Navigation & Lazy',
        params: 'Params & Binding',
        guards: 'Functional Guards',
        resolvers: 'Resolvers & Title',
        notFound: 'Test 404 Route',
      },
    },
    snippet: {
      copy: 'Copy',
      copied: 'Copied!',
    },
    routeTitles: {
      'Visão Geral': 'Overview',
      'Navegação & Lazy Loading': 'Navigation & Lazy Loading',
      'Parâmetros & Input Binding': 'Params & Input Binding',
      'Parâmetros de Rota': 'Route Params',
      'Detalhes do Produto (Rota Filha)': 'Product Details (Child Route)',
      'Guards Funcionais': 'Functional Guards',
      'Rota Protegida (canActivate)': 'Protected Route (canActivate)',
      'Editor Protegido (canDeactivate)': 'Protected Editor (canDeactivate)',
      'Feature Flag Beta (canMatch)': 'Beta Feature Flag (canMatch)',
      'Feature Estável (canMatch fallback)': 'Stable Feature (canMatch fallback)',
      'Resolvers & TitleStrategy': 'Resolvers & TitleStrategy',
      '404 • Rota não encontrada': '404 • Route not found',
    },
    telemetry: {
      triggerPrefix: 'Trigger',
      guardsStart: 'Running canMatch / canActivate / canDeactivate',
      guardsApproved: 'Approved by guards',
      guardsBlocked: 'Blocked by guard',
      resolveStart: 'Pre-loading data via ResolveFn',
      resolveEnd: 'Data resolved before activation',
      navEndPrefix: 'Completed in',
      navCancelled: 'Navigation cancelled',
      navError: 'Navigation error',
    },
    guardsMessages: {
      unauthenticated:
        'canActivate blocked /guards/protected: enable "Authenticated User" in the control panel to allow access.',
      wrongRolePrefix: 'canActivate blocked /guards/protected: role',
      wrongRoleRequired: 'required',
      wrongRoleCurrent: 'current',
    },
    products: {
      '1': {
        name: 'Notebook Dev Pro 16',
        category: 'Computers',
        summary:
          'Mock catalog item used to demonstrate path params (:id), query params (?currency), and resolvers.',
        specs: ['32 GB RAM', '1 TB NVMe SSD', '16" QHD Display', 'Backlit Keyboard'],
      },
      '2': {
        name: 'Monitor Ultrawide 34 QHD',
        category: 'Monitors',
        summary:
          'Mock catalog item used to demonstrate reactive updates without recreating the component.',
        specs: ['3440 × 1440 px', '144 Hz IPS', '90 W USB-C', 'Ergonomic Stand'],
      },
      '3': {
        name: 'Low-Profile Mechanical Keyboard',
        category: 'Peripherals',
        summary:
          'Mock catalog item used to test parameter inheritance inside the /details child route.',
        specs: ['Tactile Switches', 'ABNT2 Layout', 'Bluetooth + USB-C', 'Aluminum Chassis'],
      },
    },
    overview: {
      badge: 'Interactive Guide • Angular 21 Router',
      descriptionBefore:
        'Hands-on reference guide demonstrating every modern way to configure, guard, resolve data, and debug routes in ',
      descriptionMiddle: ' — 100% standalone, Signals-first, with ',
      descriptionAfter: ' and live telemetry.',
      startModuleBtn: 'Start with Module 1 →',
      openOutletBtn: 'Open Named Outlet (Telemetry)',
      testOutletBtn: 'Test Named Outlet →',
      exploreModuleBtn: 'Explore Module →',
      featuresTitleBefore: 'Active ',
      featuresTitleAfter: ' features in this app',
      featuresSubtitleBefore: 'In modern Angular, ',
      featuresSubtitleMiddle: ' is replaced by tree-shakeable features passed directly to ',
      featuresSubtitleAfter: '.',
      modules: [
        {
          key: 'navigation',
          title: 'Navigation & Lazy Loading',
          badge: 'loadComponent / loadChildren',
          route: '/navigation',
          description:
            'Compare routerLink, Router.navigate, queryParamsHandling (merge/preserve), replaceUrl, and on-demand loading with zero NgModules.',
        },
        {
          key: 'params',
          title: 'Params & Input Binding',
          badge: 'withComponentInputBinding',
          route: '/params/1',
          description:
            'See Signal input() receiving :id, ?queryParams, and route.data side by side with reactive ActivatedRoute, plus child route param inheritance.',
        },
        {
          key: 'guards',
          title: 'Functional Guards',
          badge: 'canActivate • canDeactivate • canMatch',
          route: '/guards',
          description:
            'Interactive sandbox testing access blocking, unsaved form protection, and dynamic component swapping at the same URL via canMatch.',
        },
        {
          key: 'resolvers',
          title: 'Resolvers & TitleStrategy',
          badge: 'ResolveFn + TitleStrategy',
          route: '/resolvers/1',
          description:
            'Async data pre-loading with a global Router progress bar and automatic document.title updates.',
        },
        {
          key: 'outlet',
          title: 'Auxiliary / Named Outlets',
          badge: '(inspector:telemetry)',
          route: '/overview',
          description:
            'Open and close the live Router events inspector purely through the URL without losing or reloading the primary route.',
        },
        {
          key: 'not-found',
          title: 'Wildcard 404 Route',
          badge: "path: '**'",
          route: '/non-existent-page',
          description:
            'Safe capture of unmatched URLs preserving the attempted route, with GitHub Pages SPA fallback (404.html).',
        },
      ],
      bootstrapSnippet: `provideRouter(
  routes,
  withComponentInputBinding(),               // Binds :params, ?query, data, and resolve to input() Signals
  withViewTransitions(),                     // Smooth native transitions via View Transitions API
  withInMemoryScrolling({
    scrollPositionRestoration: 'enabled',    // Restores scroll position on history navigation
    anchorScrolling: 'enabled',              // Native support for #fragments
  }),
  withRouterConfig({
    paramsInheritanceStrategy: 'always',     // Child routes inherit parent :params
  }),
  withPreloading(PreloadAllModules),         // Preloads lazy chunks in the background
)`,
    },
    navigation: {
      title: 'Declarative, Programmatic Navigation & Lazy Loading',
      descBefore: 'Understand when to use ',
      descMiddle1: ' in templates vs. ',
      descMiddle2: ' in TypeScript, how to preserve or merge ',
      descMiddle3: ', and how to replace legacy ',
      descMiddle4: ' with ',
      descAfter: '.',
      declarativeTitle: '1. Declarative Navigation',
      declarativeSubtitleBefore:
        'Preferred for menus, cards, and link buttons: preserves native accessibility (',
      declarativeSubtitleAfter: ', open in new tab, middle-click, and SEO).',
      recommendedForLinks: 'Recommended for Links',
      product1Btn: 'Product #1 (BRL)',
      product2Btn: 'Product #2 (USD + #specs)',
      product3Btn: 'Product #3 via Resolver',
      declarativeSnippetTitle: 'Declarative Template',
      declarativeSnippet: `<!-- Declarative link with queryParams, fragment, and active class -->
<a
  [routerLink]="['/params', 2]"
  [queryParams]="{ currency: 'USD', highlight: true }"
  fragment="specs"
  routerLinkActive="active-link"
  [routerLinkActiveOptions]="{ exact: false }"
>
  View Product #2 in USD
</a>`,
      programmaticTitle: '2. Programmatic Navigation',
      programmaticSubtitleBefore:
        'Ideal after async actions (form submit, login, dynamic filters). Test ',
      programmaticSubtitleMiddle: ' and ',
      programmaticSubtitleAfter: ' below:',
      imperativeBadge: 'Imperative',
      clearBtn: 'Clear (replaceUrl: true)',
      goToProduct3Btn: 'Go to /params/3 →',
      urlStateLabel: 'Current URL state on this page:',
      noneValue: 'none',
      programmaticSnippetTitle: 'Programmatic TypeScript',
      programmaticSnippet: `// Programmatic navigation merging queryParams without losing existing filters
await this.router.navigate([], {
  relativeTo: this.route,
  queryParams: { sort: 'price', page: 2 },
  queryParamsHandling: 'merge', // 'merge' keeps old params; 'preserve' ignores new ones
  replaceUrl: false,            // true replaces the current history entry
});`,
      lazyTitle: '3. Modern Lazy Loading (Zero NgModules) & Preloading',
      lazySubtitleBefore: 'Every route in this guide is an isolated JavaScript chunk. With ',
      lazySubtitleAfter:
        ', the initial bundle stays slim while other modules preload in the background after first render.',
      lazySnippet: `// 1. Lazy loading a single standalone component (most common)
{
  path: 'navigation',
  loadComponent: () => import('./pages/navigation-guide/navigation-guide').then((m) => m.NavigationGuide),
}

// 2. Lazy loading an entire standalone route tree (replaces NgModules!)
{
  path: 'params',
  loadChildren: () => import('./pages/params-guide/params.routes').then((m) => m.PARAMS_ROUTES),
}`,
    },
    params: {
      titleBefore: 'Params: Signal ',
      titleMiddle: ' vs. ',
      descBefore: 'With ',
      descMiddle1: ', path params (',
      descMiddle2: '), query params (',
      descMiddle3: '), ',
      descMiddle4: ', and ',
      descMiddle5: ' become Signal ',
      descAfter: 's directly — eliminating subscription boilerplate.',
      defaultSectionLabel: 'Standalone loadChildren',
      routeDataSectionLabel: 'Product Catalog (route.data)',
      controlsTitle: 'Interactive URL Controls',
      controlsSubtitleBefore: 'Switch product, currency, highlight, and open the child route ',
      controlsSubtitleAfter:
        ' to watch both mechanisms react in real time without recreating the component.',
      productPrefix: 'Product',
      toggleCurrencyPrefix: 'Toggle Currency',
      openChildBtn: 'Open Child Route /details →',
      mockDataBadge: 'Mock Sample Data',
      approachATitle: 'Approach A:',
      approachASubtitleBefore: 'Zero dependency on ',
      approachASubtitleAfter: ' inside the component',
      recommendedBadge: 'Recommended',
      approachBTitle: 'Approach B:',
      approachBSubtitleBefore: 'Useful for ',
      approachBSubtitleMiddle: ', ',
      approachBSubtitleAfter: ', or route tree traversal',
      noneValue: 'none',
      activatedRouteSnippetTitle: 'Reactive ActivatedRoute',
      inputBindingSnippet: `// With withComponentInputBinding() in provideRouter():
// :id (path), ?currency (query), ?highlight (transform), and sectionLabel (route.data)
export class ParamsGuide {
  public readonly id = input.required<string>();
  public readonly currency = input<string>('BRL');
  public readonly highlight = input(false, { transform: booleanAttribute });
  public readonly sectionLabel = input<string>('');
}`,
      activatedRouteSnippet: `// Via ActivatedRoute (RxJS -> Signal) to compose pipelines or read fragments:
private readonly route = inject(ActivatedRoute);

protected readonly routeId = toSignal(
  this.route.paramMap.pipe(map((p) => p.get('id') ?? '')),
  { initialValue: '' },
);`,
      childBadge: "Nested Child Route (paramsInheritanceStrategy: 'always')",
      childTitlePrefix: 'Details for',
      childDescBefore: 'This child component received ',
      childDescMiddle: ' directly via ',
      childDescAfter: ' inherited from parent route ',
      closeDetailsBtn: 'Close Details',
    },
    guards: {
      titleBefore: 'Functional Guards:',
      titleAnd: ' & ',
      descBefore: 'In Angular 21, class-based guards were replaced by pure functions using ',
      descMiddle: '. Toggle the sandbox switches below (persisted via ',
      descAfter: ') and test all 3 guard types live!',
      controlTitle: 'Sandbox Control Panel',
      controlSubtitle:
        'Adjust authentication, role, and feature flag before clicking the child routes below',
      authenticated: 'Authenticated',
      loggedOut: 'Logged out',
      sessionLabel: 'Session',
      simulateLogout: 'Simulate Logged Out',
      simulateLogin: 'Simulate Authenticated',
      activeRoleLabel: 'Active Role',
      betaFlagLabel: 'Beta Feature Flag',
      betaOn: 'ENABLED (v2)',
      betaOff: 'DISABLED (v1)',
      guardBlockedPrefix: 'Guard Blocked:',
      testCanActivateBtn: 'Test canActivate (/guards/protected)',
      testCanDeactivateBtn: 'Test canDeactivate (/guards/editor)',
      testCanMatchBtn: 'Test canMatch (/guards/feature)',
      canMatchCardTitle: 'in practice (same URL, different chunks)',
      canMatchCardSubtitleBefore: 'Unlike ',
      canMatchCardSubtitleMiddle1: ', when ',
      canMatchCardSubtitleMiddle2: ' returns ',
      canMatchCardSubtitleStrong: 'is not even downloaded',
      canMatchCardSubtitleMiddle3: ' and the Router falls through to the next route with the same ',
      canMatchCardSubtitleAfter: '.',
      canMatchSnippetTitle: 'Feature Flag with canMatch',
      canMatchSnippet: `// Two routes with the SAME path ('feature') differentiated by canMatch!
{
  path: 'feature',
  canMatch: [featureFlagGuard], // When false, Angular skips the chunk and tries the next route
  loadComponent: () => import('./feature-beta/feature-beta').then((m) => m.FeatureBeta),
},
{
  path: 'feature',
  loadComponent: () => import('./feature-stable/feature-stable').then((m) => m.FeatureStable),
}`,
      canActivateCardTitleMiddle: ' with ',
      canActivateCardSubtitleBefore: 'Always prefer returning a ',
      canActivateCardSubtitleMiddle: ' instead of calling ',
      canActivateCardSubtitleAfter:
        ' inside a guard — prevents race conditions when multiple guards run in parallel.',
      guardsSnippet: `// Modern functional guard (CanActivateFn) returning UrlTree for safe redirects
export const demoAccessGuard: CanActivateFn = (route) => {
  const demoState = inject(RouterDemoStateService);
  const router = inject(Router);
  const requiredRole = route.data['requiredRole'] as DemoRole | undefined;

  if (!demoState.isAuthenticated() || (requiredRole && demoState.role() !== requiredRole)) {
    return router.createUrlTree(['/guards']);
  }
  return true;
};`,
      protectedBadge: 'canActivate: APPROVED',
      protectedTitle: 'Admin Area Unlocked',
      protectedSubtitleBefore: 'The ',
      protectedSubtitleMiddle: ' verified ',
      protectedSubtitleAfter: ' before activating this route.',
      betaBadge: 'canMatch = true • Beta Version v2',
      betaTitleBefore: 'Component ',
      betaTitleMiddle: ' loaded at ',
      betaSubtitleBefore: 'The feature flag is ',
      betaSubtitleStrong: 'enabled',
      betaSubtitleMiddle1: '. ',
      betaSubtitleMiddle2: ' returned ',
      betaSubtitleAfter:
        ' and the Router loaded the lazy FeatureBeta chunk without changing the URL! Turn off the flag above and click "Test canMatch" to see the stable version at the same URL.',
      stableBadge: 'canMatch = false • Stable Version v1',
      stableTitleBefore: 'Component ',
      stableTitleMiddle: ' loaded at ',
      stableSubtitleBefore: 'The Beta feature flag is ',
      stableSubtitleStrong: 'disabled',
      stableSubtitleMiddle: '. ',
      stableSubtitleAfter:
        ' skipped the Beta route (without even downloading its chunk!) and fell back to this stable component at the same URL.',
      editorInitialValue: 'Initial route configuration',
      editorDirtyBadge: 'Dirty (Blocks exit)',
      editorPristineBadge: 'Pristine (Free to leave)',
      editorTitlePrefix: 'Editor Protected by',
      editorSubtitleBefore:
        'Type something in the field below and try clicking another page in the sidebar — ',
      editorSubtitleAfter: ' will intercept and prevent data loss!',
      editorFieldLabel: 'Route notes',
      editorBlockedPrefix: 'Navigation blocked by',
      editorBlockedAfter: 'Save or discard your changes before leaving this route.',
      editorSavedMsg: 'Changes saved! canDeactivate now allows leaving this route.',
      editorDiscardedMsg: 'Changes discarded! Navigation unlocked.',
      editorSaveBtn: 'Save Changes',
      editorDiscardBtn: 'Discard',
    },
    resolvers: {
      titleBefore: 'Resolvers (',
      titleAnd: ') & ',
      descBefore:
        'Resolvers pre-load async data before activating the component (triggering the top progress bar), while ',
      descMiddle: ' automatically standardizes ',
      descAfter: ' for SEO and accessibility.',
      latencyTitlePrefix: 'Latency Test for',
      latencySubtitleBefore:
        'Pick a simulated latency and switch products: watch the animated top progress bar and the ',
      latencySubtitleMiddle: ' / ',
      latencySubtitleAfter: ' events in the Named Outlet!',
      latencyBtnPrefix: 'Latency',
      resolveProductPrefix: 'Resolve Product',
      testNotFoundIdBtn: 'Test Unknown ID (#999)',
      resolvedHeaderBefore: 'Data delivered by ',
      resolvedHeaderMiddle: ' straight into ',
      resolvedHeaderAfter: ':',
      mockDataBadge: 'Mock Sample Data',
      notFoundPrefix: 'Product #',
      notFoundMiddle: ' not found:',
      notFoundAfter: ' the resolver safely returned null without breaking route activation.',
      cardATitleMiddle: ' + ',
      cardASubtitleBefore: 'The key defined in ',
      cardASubtitleMiddle: ' is automatically bound to the matching ',
      cardASubtitleAfter: ' on the component.',
      cardBSubtitle: 'Current title applied automatically:',
      resolverSnippet: `// 1. Functional resolver (ResolveFn)
export const productDetailResolver: ResolveFn<CatalogProduct | null> = (route) => {
  const catalog = inject(ProductCatalogService);
  return catalog.fetchById(route.paramMap.get('id') ?? '1');
};

// 2. Route definition + direct binding via Signal input()
{
  path: 'resolvers/:id',
  resolve: { resolvedProduct: productDetailResolver },
  loadComponent: () => import('./resolvers-guide').then((m) => m.ResolversGuide),
}`,
      titleStrategySnippet: `@Injectable({ providedIn: 'root' })
export class CustomTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);

  public override updateTitle(snapshot: RouterStateSnapshot): void {
    const routeTitle = this.buildTitle(snapshot);
    this.title.setTitle(routeTitle ? \`\${routeTitle} • RSS Angular Routes\` : 'RSS Angular Routes');
  }
}`,
    },
    inspector: {
      ariaLabel: 'Named Outlet Inspector',
      title: 'Live Router Telemetry',
      closeBtn: 'Close ✕',
      calloutBefore: 'This drawer is rendered inside ',
      calloutMiddle: ' and driven purely by the URL ',
      calloutAfter:
        '. Navigate across pages on the left and watch the events stream below without closing this drawer!',
      activeUrl: 'Active URL',
      routerEventsPrefix: 'Router Events',
      clearBtn: 'Clear',
      emptyLog: 'Navigate to any route to capture Angular Router events.',
    },
    notFound: {
      badge: 'HTTP 404 • Wildcard Route (**)',
      title: 'Route not found',
      descBefore: 'No route definition in ',
      descMiddle1: ' matched the path ',
      descMiddle2: '. Angular followed its ',
      descAfter: ' strategy and activated the wildcard route ',
      deployTipTitle: 'GitHub Pages Deploy Tip:',
      deployTipBefore: 'so direct refreshes (F5) on SPA routes like ',
      deployTipMiddle1: ' do not return a static-host 404, the workflow copies ',
      deployTipMiddle2: ' to ',
      deployTipMiddle3: ' and creates ',
      deployTipAfter: '.',
      backOverviewBtn: '← Back to Overview',
      goNavigationBtn: 'Go to Navigation',
      wildcardSnippet: `// The wildcard route ('**') MUST always be the last entry in your routes array!
// Angular evaluates routes in declaration order (first-match wins).
{
  path: '**',
  title: '404 • Route not found',
  loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
}`,
    },
  },
};
