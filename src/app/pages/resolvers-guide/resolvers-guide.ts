import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CatalogProduct } from '@core/models/product.model';
import { ProductCatalogService } from '@core/services/product-catalog/product-catalog.service';
import { RouterDemoStateService } from '@core/services/router-demo-state/router-demo-state.service';
import { CustomTitleStrategy } from '@core/strategies/custom-title/custom-title.strategy';
import { CodeSnippet } from '@shared/components/code-snippet/code-snippet';

@Component({
  selector: 'app-resolvers-guide',
  imports: [JsonPipe, RouterLink, RouterLinkActive, CodeSnippet],
  templateUrl: './resolvers-guide.html',
  styleUrl: './resolvers-guide.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResolversGuide {
  private readonly catalog = inject(ProductCatalogService);
  protected readonly demoState = inject(RouterDemoStateService);
  protected readonly titleStrategy = inject(CustomTitleStrategy);

  // Recebidos automaticamente via withComponentInputBinding()!
  public readonly id = input.required<string>();
  public readonly resolvedProduct = input<CatalogProduct | null>(null);

  protected readonly products = this.catalog.getAll();
  protected readonly latencyOptions: readonly number[] = [150, 450, 900];

  protected readonly resolverSnippet = `// 1. Resolver funcional (ResolveFn)
export const productDetailResolver: ResolveFn<CatalogProduct | null> = (route) => {
  const catalog = inject(ProductCatalogService);
  return catalog.fetchById(route.paramMap.get('id') ?? '1');
};

// 2. Na definição de rota + recebimento direto via Signal input()
{
  path: 'resolvers/:id',
  resolve: { resolvedProduct: productDetailResolver },
  loadComponent: () => import('./resolvers-guide').then((m) => m.ResolversGuide),
}`;

  protected readonly titleStrategySnippet = `@Injectable({ providedIn: 'root' })
export class CustomTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);

  public override updateTitle(snapshot: RouterStateSnapshot): void {
    const routeTitle = this.buildTitle(snapshot);
    this.title.setTitle(routeTitle ? \`\${routeTitle} • RSS Angular Routes\` : 'RSS Angular Routes');
  }
}`;
}
