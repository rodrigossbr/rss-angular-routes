import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCatalogService } from '@core/services/product-catalog/product-catalog.service';
import { RssI18nTranslatePipe } from '@rssbr/i18n-translate';

@Component({
  selector: 'app-params-details',
  imports: [RouterLink, RssI18nTranslatePipe],
  templateUrl: './params-details.html',
  styleUrl: './params-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParamsDetails {
  private readonly catalog = inject(ProductCatalogService);

  // Herdado automaticamente da rota pai `:id` graças a paramsInheritanceStrategy: 'always'!
  public readonly id = input.required<string>();
  protected readonly product = computed(() => this.catalog.findById(this.id()));
}
