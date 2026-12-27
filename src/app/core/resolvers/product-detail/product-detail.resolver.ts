import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { CatalogProduct } from '../../models/product.model';
import { ProductCatalogService } from '../../services/product-catalog/product-catalog.service';

export const productDetailResolver: ResolveFn<CatalogProduct | null> = (route) => {
  const catalog = inject(ProductCatalogService);
  const id = route.paramMap.get('id') ?? '1';
  return catalog.fetchById(id);
};
