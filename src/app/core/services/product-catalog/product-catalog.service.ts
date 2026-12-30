import { inject, Injectable } from '@angular/core';
import { RssI18nTranslateService } from '@rssbr/i18n-translate';
import { delay, Observable, of } from 'rxjs';
import {
  CATALOG_PRODUCTS,
  CatalogProduct,
  ProductTranslationKeys,
} from '../../models/product.model';
import { RouterDemoStateService } from '../router-demo-state/router-demo-state.service';

@Injectable({
  providedIn: 'root',
})
export class ProductCatalogService {
  private readonly demoState = inject(RouterDemoStateService);
  private readonly i18n = inject(RssI18nTranslateService);

  private readonly translationKeys: Readonly<Record<string, ProductTranslationKeys | undefined>> = {
    '1': {
      name: 'products.p1.name',
      category: 'products.p1.category',
      summary: 'products.p1.summary',
      specs: [
        'products.p1.specs.s1',
        'products.p1.specs.s2',
        'products.p1.specs.s3',
        'products.p1.specs.s4',
      ],
    },
    '2': {
      name: 'products.p2.name',
      category: 'products.p2.category',
      summary: 'products.p2.summary',
      specs: [
        'products.p2.specs.s1',
        'products.p2.specs.s2',
        'products.p2.specs.s3',
        'products.p2.specs.s4',
      ],
    },
    '3': {
      name: 'products.p3.name',
      category: 'products.p3.category',
      summary: 'products.p3.summary',
      specs: [
        'products.p3.specs.s1',
        'products.p3.specs.s2',
        'products.p3.specs.s3',
        'products.p3.specs.s4',
      ],
    },
  };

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
    const keys = this.translationKeys[product.id];
    if (!keys) {
      return product;
    }
    return {
      ...product,
      name: this.i18n.t(keys.name),
      category: this.i18n.t(keys.category),
      summary: this.i18n.t(keys.summary),
      specs: keys.specs.map((specKey) => this.i18n.t(specKey)),
    };
  }
}
