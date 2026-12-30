import { TestBed } from '@angular/core/testing';
import { ROUTES_I18N_CONFIG } from '@core/services/i18n/routes-i18n.config';
import { provideRssI18nTranslate } from '@rssbr/i18n-translate';
import { firstValueFrom } from 'rxjs';
import { RouterDemoStateService } from '../router-demo-state/router-demo-state.service';
import { ProductCatalogService } from './product-catalog.service';

describe('ProductCatalogService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    });
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should return catalog list, find by id, and resolve asynchronously', async () => {
    const demoState = TestBed.inject(RouterDemoStateService);
    demoState.setResolverDelay(0);
    const service = TestBed.inject(ProductCatalogService);

    expect(service.getAll()).toHaveLength(3);
    expect(service.findById('1')?.id).toBe('1');
    expect(service.findById('999')).toBeNull();

    const resolved = await firstValueFrom(service.fetchById('2'));
    expect(resolved?.id).toBe('2');
  });
});
