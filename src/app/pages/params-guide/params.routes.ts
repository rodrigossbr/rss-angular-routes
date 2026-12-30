import { Routes } from '@angular/router';

export const PARAMS_ROUTES: Routes = [
  {
    path: '',
    redirectTo: '1',
    pathMatch: 'full',
  },
  {
    path: ':id',
    title: 'routeTitles.paramsRoute',
    data: {
      sectionLabel: 'Catálogo de Produtos (route.data)',
      cachePolicy: 'stale-while-revalidate',
    },
    loadComponent: () => import('./params-guide').then((m) => m.ParamsGuide),
    children: [
      {
        path: 'details',
        title: 'routeTitles.paramsDetails',
        loadComponent: () => import('./params-details/params-details').then((m) => m.ParamsDetails),
      },
    ],
  },
];
