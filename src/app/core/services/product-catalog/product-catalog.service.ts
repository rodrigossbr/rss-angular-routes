import { inject, Injectable } from '@angular/core';
import { I18nService } from '@core/services/i18n/i18n.service';
import { delay, Observable, of } from 'rxjs';
import { CATALOG_PRODUCTS, CatalogProduct } from '../../models/product.model';
import { RouterDemoStateService } from '../router-demo-state/router-demo-state.service';

@Injectable({
  providedIn: 'root',
})
export class ProductCatalogService {
  private readonly demoState = inject(RouterDemoStateService);
  private readonly i18n = inject(I18nService);

  public getAll(): readonly CatalogProduct[] {
    return CATALOG_PRODUCTS.map((item) => this.localize(item));
  }

  public findById(id: string): CatalogProduct | null {
    const product = CATALOG_PRODUCTS.find((item) => item.id === id);
    return product ? this.localize(product) : null;
  }

  public fetchById(id: string): Observable<CatalogProduct | null> {
    const product = this.findById(id);
    const delayMs = this.demoState.resolverDelayMs();
    return of(product).pipe(delay(delayMs));
  }

  private localize(product: CatalogProduct): CatalogProduct {
    const translated = this.i18n.t().products[product.id];
    if (!translated) {
      return product;
    }
    return {
      ...product,
      name: translated.name,
      category: translated.category,
      summary: translated.summary,
      specs: translated.specs,
    };
  }
}
