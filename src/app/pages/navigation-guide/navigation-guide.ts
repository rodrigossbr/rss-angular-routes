import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CodeSnippet } from '@shared/components/code-snippet/code-snippet';

@Component({
  selector: 'app-navigation-guide',
  imports: [JsonPipe, RouterLink, RouterLinkActive, CodeSnippet],
  templateUrl: './navigation-guide.html',
  styleUrl: './navigation-guide.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationGuide {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly currentQueryParams = toSignal(this.route.queryParams, { initialValue: {} });
  protected readonly currentFragment = toSignal(this.route.fragment, { initialValue: null });

  protected readonly declarativeSnippet = `<!-- Link declarativo com queryParams, fragment e classe ativa -->
<a
  [routerLink]="['/params', 2]"
  [queryParams]="{ currency: 'USD', highlight: true }"
  fragment="specs"
  routerLinkActive="active-link"
  [routerLinkActiveOptions]="{ exact: false }"
>
  Ver Produto #2 em USD
</a>`;

  protected readonly programmaticSnippet = `// Navegação programática com merge de queryParams sem perder filtros atuais
await this.router.navigate([], {
  relativeTo: this.route,
  queryParams: { sort: 'price', page: 2 },
  queryParamsHandling: 'merge', // 'merge' mantém parâmetros antigos; 'preserve' ignora novos
  replaceUrl: false,            // true substitui a entrada atual do histórico
});`;

  protected readonly lazySnippet = `// 1. Lazy loading de um único componente standalone (mais comum)
{
  path: 'navigation',
  loadComponent: () => import('./pages/navigation-guide/navigation-guide').then((m) => m.NavigationGuide),
}

// 2. Lazy loading de um conjunto inteiro de rotas standalone (substitui NgModules!)
{
  path: 'params',
  loadChildren: () => import('./pages/params-guide/params.routes').then((m) => m.PARAMS_ROUTES),
}`;

  protected async mergeFilter(sort: 'price' | 'name'): Promise<void> {
    await this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { sort, page: 1 },
      queryParamsHandling: 'merge',
    });
  }

  protected async toggleTag(tag: string): Promise<void> {
    await this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tag },
      queryParamsHandling: 'merge',
      fragment: 'lab-result',
    });
  }

  protected async replaceClearParams(): Promise<void> {
    await this.router.navigate(['/navigation'], {
      replaceUrl: true,
    });
  }

  protected async navigateToProduct(id: string): Promise<void> {
    await this.router.navigate(['/params', id], {
      queryParams: { currency: 'BRL', highlight: true },
    });
  }
}
