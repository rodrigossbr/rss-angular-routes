import { RssI18nDictionary } from '@rssbr/i18n-translate';

export default class RoutesPtDictionary implements RssI18nDictionary {
  public getValues() {
    return {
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
      routeTitles: {
        overview: 'Visão Geral',
        navigation: 'Navegação & Lazy Loading',
        params: 'Parâmetros & Input Binding',
        paramsRoute: 'Parâmetros de Rota',
        paramsDetails: 'Detalhes do Produto (Rota Filha)',
        guards: 'Guards Funcionais',
        guardsProtected: 'Rota Protegida (canActivate)',
        guardsEditor: 'Editor Protegido (canDeactivate)',
        guardsBeta: 'Feature Flag Beta (canMatch)',
        guardsStable: 'Feature Estável (canMatch fallback)',
        resolvers: 'Resolvers & TitleStrategy',
        notFound: '404 • Rota não encontrada',
      },
      telemetry: {
        trigger: 'Trigger: {{trigger}}',
        guardsStart: 'Executando canMatch / canActivate / canDeactivate',
        guardsApproved: 'Aprovado pelos guards',
        guardsBlocked: 'Bloqueado por guard',
        resolveStart: 'Pré-carregando dados via ResolveFn',
        resolveEnd: 'Dados resolvidos antes da ativação',
        navEnd: 'Concluída em {{duration}}ms',
        navCancelled: 'Navegação cancelada',
        navError: 'Erro durante a navegação',
      },
      guardsMessages: {
        unauthenticated:
          'canActivate bloqueou /guards/protected: ative "Usuário Autenticado" no painel de controle para liberar.',
        wrongRole:
          'canActivate bloqueou /guards/protected: role "{{required}}" obrigatória (atual: "{{current}}").',
      },
      products: {
        p1: {
          name: 'Notebook Dev Pro 16',
          category: 'Computadores',
          summary:
            'Item fictício de catálogo usado para demonstrar path params (:id), query params (?currency) e resolvers.',
          specs: {
            s1: '32 GB RAM',
            s2: 'SSD NVMe 1 TB',
            s3: 'Tela 16 pol. QHD',
            s4: 'Teclado Retroiluminado',
          },
        },
        p2: {
          name: 'Monitor Ultrawide 34 QHD',
          category: 'Monitores',
          summary:
            'Item fictício de catálogo usado para demonstrar atualização reativa sem recriar o componente.',
          specs: {
            s1: '3440 × 1440 px',
            s2: '144 Hz IPS',
            s3: 'USB-C 90 W',
            s4: 'Suporte Ergonômico',
          },
        },
        p3: {
          name: 'Teclado Mecânico Low-Profile',
          category: 'Periféricos',
          summary:
            'Item fictício de catálogo usado para testar herança de parâmetros na rota filha /details.',
          specs: {
            s1: 'Switches Táteis',
            s2: 'Layout ABNT2',
            s3: 'Bluetooth + USB-C',
            s4: 'Chassi em Alumínio',
          },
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
        modules: {
          navigation: {
            title: 'Navegação & Lazy Loading',
            badge: 'loadComponent / loadChildren',
            route: '/navigation',
            description:
              'Compare routerLink, Router.navigate, queryParamsHandling (merge/preserve), replaceUrl e carregamento sob demanda sem NgModules.',
          },
          params: {
            title: 'Parâmetros & Input Binding',
            badge: 'withComponentInputBinding',
            route: '/params/1',
            description:
              'Veja lado a lado Signal input() recebendo :id, ?queryParams e data versus ActivatedRoute reativo, além de herança de parâmetros em rotas filhas.',
          },
          guards: {
            title: 'Guards Funcionais',
            badge: 'canActivate • canDeactivate • canMatch',
            route: '/guards',
            description:
              'Sandbox interativo testando bloqueio de acesso, proteção de formulários não salvos e troca dinâmica de componente na mesma URL via canMatch.',
          },
          resolvers: {
            title: 'Resolvers & TitleStrategy',
            badge: 'ResolveFn + TitleStrategy',
            route: '/resolvers/1',
            description:
              'Pré-carregamento assíncrono de dados com barra de progresso global no Router e atualização automática de document.title.',
          },
          outlet: {
            title: 'Auxiliary / Named Outlets',
            badge: '(inspector:telemetry)',
            route: '/overview',
            description:
              'Abra e feche o inspetor de eventos do Router diretamente pela URL sem perder ou recarregar a rota principal.',
          },
          notFound: {
            title: 'Rota Wildcard 404',
            badge: "path: '**'",
            route: '/pagina-que-nao-existe',
            description:
              'Captura segura de URLs inválidas com preservação da rota tentada e fallback SPA configurado para GitHub Pages (404.html).',
          },
        },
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
        productBtn: 'Produto #{{id}}',
        toggleCurrencyBtn: 'Alternar Moeda ({{currency}})',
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
        latencyBtn: 'Latência {{ms}}ms',
        resolveProductBtn: 'Resolver Produto #{{id}}',
        testNotFoundIdBtn: 'Testar ID Inexistente (#999)',
        resolvedHeaderBefore: 'Dado entregue pelo ',
        resolvedHeaderMiddle: ' direto no ',
        resolvedHeaderAfter: ':',
        mockDataBadge: 'Dados Fictícios de Exemplo',
        notFoundTitle: 'Produto #{{id}} não encontrado:',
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
        routerEvents: 'Eventos do Router ({{count}})',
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
    } as const;
  }
}

export type RoutesPtValues = ReturnType<RoutesPtDictionary['getValues']>;

declare module '@rssbr/i18n-translate' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface RssI18nSchema extends RoutesPtValues {}
}
