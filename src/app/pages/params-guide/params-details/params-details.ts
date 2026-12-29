import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '@core/services/i18n/i18n.service';
import { ProductCatalogService } from '@core/services/product-catalog/product-catalog.service';

@Component({
  selector: 'app-params-details',
  imports: [RouterLink],
  templateUrl: './params-details.html',
  styleUrl: './params-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParamsDetails {
  private readonly catalog = inject(ProductCatalogService);
  protected readonly i18n = inject(I18nService);

  // Herdado automaticamente da rota pai `:id` graças a paramsInheritanceStrategy: 'always'!
  public readonly id = input.required<string>();
  protected readonly product = computed(() => this.catalog.findById(this.id()));
}
