import { inject, Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { CATALOG_PRODUCTS, CatalogProduct } from '../../models/product.model';
import { RouterDemoStateService } from '../router-demo-state/router-demo-state.service';

@Injectable({
  providedIn: 'root',
})
export class ProductCatalogService {
  private readonly demoState = inject(RouterDemoStateService);

  public getAll(): readonly CatalogProduct[] {
    return CATALOG_PRODUCTS;
  }

  public findById(id: string): CatalogProduct | null {
    return CATALOG_PRODUCTS.find((item) => item.id === id) ?? null;
  }

  public fetchById(id: string): Observable<CatalogProduct | null> {
    const product = this.findById(id);
    const delayMs = this.demoState.resolverDelayMs();
    return of(product).pipe(delay(delayMs));
  }
}
