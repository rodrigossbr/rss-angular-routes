import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, convertToParamMap, RouterStateSnapshot } from '@angular/router';
import { ROUTES_I18N_CONFIG } from '@core/services/i18n/routes-i18n.config';
import { provideRssI18nTranslate } from '@rssbr/i18n-translate';
import { firstValueFrom, Observable } from 'rxjs';
import { CatalogProduct } from '../../models/product.model';
import { RouterDemoStateService } from '../../services/router-demo-state/router-demo-state.service';
import { productDetailResolver } from './product-detail.resolver';

describe('productDetailResolver', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    });
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should resolve product by route id and default to id 1 when missing', async () => {
    TestBed.inject(RouterDemoStateService).setResolverDelay(0);
    const state = {} as unknown as RouterStateSnapshot;

    const routeWithId = {
      paramMap: convertToParamMap({ id: '3' }),
    } as unknown as ActivatedRouteSnapshot;
    const obs3 = TestBed.runInInjectionContext(() =>
      productDetailResolver(routeWithId, state),
    ) as Observable<CatalogProduct | null>;
    expect((await firstValueFrom(obs3))?.id).toBe('3');

    const routeWithoutId = { paramMap: convertToParamMap({}) } as unknown as ActivatedRouteSnapshot;
    const obs1 = TestBed.runInInjectionContext(() =>
      productDetailResolver(routeWithoutId, state),
    ) as Observable<CatalogProduct | null>;
    expect((await firstValueFrom(obs1))?.id).toBe('1');
  });
});
