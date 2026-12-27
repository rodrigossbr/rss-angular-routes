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
    title: 'Visão Geral',
    loadComponent: () => import('./pages/overview/overview').then((m) => m.Overview),
  },
  {
    path: 'navigation',
    title: 'Navegação & Lazy Loading',
    loadComponent: () =>
      import('./pages/navigation-guide/navigation-guide').then((m) => m.NavigationGuide),
  },
  {
    path: 'params',
    title: 'Parâmetros & Input Binding',
    loadChildren: () => import('./pages/params-guide/params.routes').then((m) => m.PARAMS_ROUTES),
  },
  {
    path: 'guards',
    title: 'Guards Funcionais',
    loadComponent: () => import('./pages/guards-guide/guards-guide').then((m) => m.GuardsGuide),
    children: [
      {
        path: 'protected',
        title: 'Rota Protegida (canActivate)',
        canActivate: [demoAccessGuard],
        data: { requiredRole: 'admin' },
        loadComponent: () =>
          import('./pages/guards-guide/protected-area/protected-area').then((m) => m.ProtectedArea),
      },
      {
        path: 'editor',
        title: 'Editor Protegido (canDeactivate)',
        canDeactivate: [unsavedChangesGuard],
        loadComponent: () =>
          import('./pages/guards-guide/unsaved-editor/unsaved-editor').then((m) => m.UnsavedEditor),
      },
      {
        path: 'feature',
        title: 'Feature Flag Beta (canMatch)',
        canMatch: [featureFlagGuard],
        loadComponent: () =>
          import('./pages/guards-guide/feature-beta/feature-beta').then((m) => m.FeatureBeta),
      },
      {
        path: 'feature',
        title: 'Feature Estável (canMatch fallback)',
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
    title: 'Resolvers & TitleStrategy',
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
    title: '404 • Rota não encontrada',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
