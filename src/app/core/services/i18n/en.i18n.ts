import { RssI18nDictionary, RssI18nShape } from '@rssbr/i18n-translate';
import { RoutesPtValues } from './pt.i18n';

export default class RoutesEnDictionary implements RssI18nDictionary {
  public getValues(): RssI18nShape<RoutesPtValues> {
    return {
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
        overview: 'Overview',
        navigation: 'Navigation & Lazy Loading',
        params: 'Params & Input Binding',
        paramsRoute: 'Route Params',
        paramsDetails: 'Product Details (Child Route)',
        guards: 'Functional Guards',
        guardsProtected: 'Protected Route (canActivate)',
        guardsEditor: 'Protected Editor (canDeactivate)',
        guardsBeta: 'Beta Feature Flag (canMatch)',
        guardsStable: 'Stable Feature (canMatch fallback)',
        resolvers: 'Resolvers & TitleStrategy',
        notFound: '404 • Route not found',
      },
      telemetry: {
        trigger: 'Trigger: {{trigger}}',
        guardsStart: 'Running canMatch / canActivate / canDeactivate',
        guardsApproved: 'Approved by guards',
        guardsBlocked: 'Blocked by guard',
        resolveStart: 'Pre-loading data via ResolveFn',
        resolveEnd: 'Data resolved before activation',
        navEnd: 'Completed in {{duration}}ms',
        navCancelled: 'Navigation cancelled',
        navError: 'Navigation error',
      },
      guardsMessages: {
        unauthenticated:
          'canActivate blocked /guards/protected: enable "Authenticated User" in the control panel to allow access.',
        wrongRole:
          'canActivate blocked /guards/protected: role "{{required}}" required (current: "{{current}}").',
      },
      products: {
        p1: {
          name: 'Notebook Dev Pro 16',
          category: 'Computers',
          summary:
            'Mock catalog item used to demonstrate path params (:id), query params (?currency), and resolvers.',
          specs: {
            s1: '32 GB RAM',
            s2: '1 TB NVMe SSD',
            s3: '16" QHD Display',
            s4: 'Backlit Keyboard',
          },
        },
        p2: {
          name: 'Monitor Ultrawide 34 QHD',
          category: 'Monitors',
          summary:
            'Mock catalog item used to demonstrate reactive updates without recreating the component.',
          specs: {
            s1: '3440 × 1440 px',
            s2: '144 Hz IPS',
            s3: '90 W USB-C',
            s4: 'Ergonomic Stand',
          },
        },
        p3: {
          name: 'Low-Profile Mechanical Keyboard',
          category: 'Peripherals',
          summary:
            'Mock catalog item used to test parameter inheritance inside the /details child route.',
          specs: {
            s1: 'Tactile Switches',
            s2: 'ABNT2 Layout',
            s3: 'Bluetooth + USB-C',
            s4: 'Aluminum Chassis',
          },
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
        modules: {
          navigation: {
            title: 'Navigation & Lazy Loading',
            badge: 'loadComponent / loadChildren',
            route: '/navigation',
            description:
              'Compare routerLink, Router.navigate, queryParamsHandling (merge/preserve), replaceUrl, and on-demand loading with zero NgModules.',
          },
          params: {
            title: 'Params & Input Binding',
            badge: 'withComponentInputBinding',
            route: '/params/1',
            description:
              'See Signal input() receiving :id, ?queryParams, and route.data side by side with reactive ActivatedRoute, plus child route param inheritance.',
          },
          guards: {
            title: 'Functional Guards',
            badge: 'canActivate • canDeactivate • canMatch',
            route: '/guards',
            description:
              'Interactive sandbox testing access blocking, unsaved form protection, and dynamic component swapping at the same URL via canMatch.',
          },
          resolvers: {
            title: 'Resolvers & TitleStrategy',
            badge: 'ResolveFn + TitleStrategy',
            route: '/resolvers/1',
            description:
              'Async data pre-loading with a global Router progress bar and automatic document.title updates.',
          },
          outlet: {
            title: 'Auxiliary / Named Outlets',
            badge: '(inspector:telemetry)',
            route: '/overview',
            description:
              'Open and close the live Router events inspector purely through the URL without losing or reloading the primary route.',
          },
          notFound: {
            title: 'Wildcard 404 Route',
            badge: "path: '**'",
            route: '/non-existent-page',
            description:
              'Safe capture of unmatched URLs preserving the attempted route, with GitHub Pages SPA fallback (404.html).',
          },
        },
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
        productBtn: 'Product #{{id}}',
        toggleCurrencyBtn: 'Toggle Currency ({{currency}})',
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
        canMatchCardSubtitleMiddle3:
          ' and the Router falls through to the next route with the same ',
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
        latencyBtn: 'Latency {{ms}}ms',
        resolveProductBtn: 'Resolve Product #{{id}}',
        testNotFoundIdBtn: 'Test Unknown ID (#999)',
        resolvedHeaderBefore: 'Data delivered by ',
        resolvedHeaderMiddle: ' straight into ',
        resolvedHeaderAfter: ':',
        mockDataBadge: 'Mock Sample Data',
        notFoundTitle: 'Product #{{id}} not found:',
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
        routerEvents: 'Router Events ({{count}})',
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
    };
  }
}
