import { Routes } from '@angular/router';
import { demoAccessGuard } from '@core/guards/demo-access/demo-access.guard';
import { featureFlagGuard } from '@core/guards/feature-flag/feature-flag.guard';
import { unsavedChangesGuard } from '@core/guards/unsaved-changes/unsaved-changes.guard';
import { productDetailResolver } from '@core/resolvers/product-detail/product-detail.resolver';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'overview',
    pathMatch: 'full',
  },
  {
    path: 'overview',
    title: 'routeTitles.overview',
    loadComponent: () => import('./pages/overview/overview').then((m) => m.Overview),
  },
  {
    path: 'navigation',
    title: 'routeTitles.navigation',
    loadComponent: () =>
      import('./pages/navigation-guide/navigation-guide').then((m) => m.NavigationGuide),
  },
  {
    path: 'params',
    title: 'routeTitles.params',
    loadChildren: () => import('./pages/params-guide/params.routes').then((m) => m.PARAMS_ROUTES),
  },
  {
    path: 'guards',
    title: 'routeTitles.guards',
    loadComponent: () => import('./pages/guards-guide/guards-guide').then((m) => m.GuardsGuide),
    children: [
      {
        path: 'protected',
        title: 'routeTitles.guardsProtected',
        canActivate: [demoAccessGuard],
        data: { requiredRole: 'admin' },
        loadComponent: () =>
          import('./pages/guards-guide/protected-area/protected-area').then((m) => m.ProtectedArea),
      },
      {
        path: 'editor',
        title: 'routeTitles.guardsEditor',
        canDeactivate: [unsavedChangesGuard],
        loadComponent: () =>
          import('./pages/guards-guide/unsaved-editor/unsaved-editor').then((m) => m.UnsavedEditor),
      },
      {
        path: 'feature',
        title: 'routeTitles.guardsBeta',
        canMatch: [featureFlagGuard],
        loadComponent: () =>
          import('./pages/guards-guide/feature-beta/feature-beta').then((m) => m.FeatureBeta),
      },
      {
        path: 'feature',
        title: 'routeTitles.guardsStable',
        loadComponent: () =>
          import('./pages/guards-guide/feature-stable/feature-stable').then((m) => m.FeatureStable),
      },
    ],
  },
  {
    path: 'resolvers',
    redirectTo: 'resolvers/1',
    pathMatch: 'full',
  },
  {
    path: 'resolvers/:id',
    title: 'routeTitles.resolvers',
    resolve: {
      resolvedProduct: productDetailResolver,
    },
    loadComponent: () =>
      import('./pages/resolvers-guide/resolvers-guide').then((m) => m.ResolversGuide),
  },
  {
    path: 'telemetry',
    outlet: 'inspector',
    loadComponent: () =>
      import('./pages/inspector-drawer/inspector-drawer').then((m) => m.InspectorDrawer),
  },
  {
    path: '**',
    title: 'routeTitles.notFound',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
