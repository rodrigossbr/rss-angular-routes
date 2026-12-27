import { Routes } from '@angular/router';

export const PARAMS_ROUTES: Routes = [
  {
    path: '',
    redirectTo: '1',
    pathMatch: 'full',
  },
  {
    path: ':id',
    title: 'Parâmetros de Rota',
    data: {
      sectionLabel: 'Catálogo de Produtos (route.data)',
      cachePolicy: 'stale-while-revalidate',
    },
    loadComponent: () => import('./params-guide').then((m) => m.ParamsGuide),
    children: [
      {
        path: 'details',
        title: 'Detalhes do Produto (Rota Filha)',
        loadComponent: () => import('./params-details/params-details').then((m) => m.ParamsDetails),
      },
    ],
  },
];
