import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CatalogProduct } from '@core/models/product.model';
import { I18nService } from '@core/services/i18n/i18n.service';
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
  protected readonly i18n = inject(I18nService);

  // Recebidos automaticamente via withComponentInputBinding()!
  public readonly id = input.required<string>();
  public readonly resolvedProduct = input<CatalogProduct | null>(null);

  protected readonly products = computed(() => this.catalog.getAll());
  protected readonly latencyOptions: readonly number[] = [150, 450, 900];
}
