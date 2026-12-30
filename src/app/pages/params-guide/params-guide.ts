import { CurrencyPipe } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ProductCatalogService } from '@core/services/product-catalog/product-catalog.service';
import { RssI18nTranslatePipe, RssI18nTranslateService } from '@rssbr/i18n-translate';
import { CodeSnippet } from '@shared/components/code-snippet/code-snippet';
import { map } from 'rxjs';

@Component({
  selector: 'app-params-guide',
  imports: [
    CurrencyPipe,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    CodeSnippet,
    RssI18nTranslatePipe,
  ],
  templateUrl: './params-guide.html',
  styleUrl: './params-guide.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParamsGuide {
  private readonly catalog = inject(ProductCatalogService);
  private readonly route = inject(ActivatedRoute);
  private readonly i18n = inject(RssI18nTranslateService);

  // 1. Forma Moderna (Angular 17+ / 21): vinculados automaticamente via withComponentInputBinding()
  public readonly id = input.required<string>();
  public readonly currency = input<string>('BRL');
  public readonly highlight = input(false, { transform: booleanAttribute });
  public readonly sectionLabel = input<string>('');

  // 2. Forma Reativa via ActivatedRoute (útil quando você precisa de streams RxJS compostos)
  protected readonly routeId$ = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: '' },
  );
  protected readonly routeCurrency$ = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('currency') ?? 'BRL')),
    { initialValue: 'BRL' },
  );
  protected readonly routeFragment = toSignal(this.route.fragment, { initialValue: null });

  protected readonly products = computed(() => this.catalog.getAll());
  protected readonly selectedProduct = computed(() => this.catalog.findById(this.id()));

  protected readonly localizedSectionLabel = computed(() => {
    const raw = this.sectionLabel();
    if (!raw) {
      return this.i18n.t('params.defaultSectionLabel');
    }
    if (raw === 'Catálogo de Produtos (route.data)') {
      return this.i18n.t('params.routeDataSectionLabel');
    }
    return raw;
  });

  protected readonly activePrice = computed(() => {
    const product = this.selectedProduct();
    if (!product) {
      return 0;
    }
    return this.currency() === 'USD' ? product.priceUsd : product.priceBrl;
  });
}
