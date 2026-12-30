import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ROUTES_I18N_CONFIG } from '@core/services/i18n/routes-i18n.config';
import { provideRssI18nTranslate } from '@rssbr/i18n-translate';
import { vi } from 'vitest';
import { NavigationGuide } from './navigation-guide';

describe('NavigationGuide', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavigationGuide],
      providers: [provideRouter([]), provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    }).compileComponents();
  });

  it('should perform programmatic navigation with merge, fragment, replaceUrl, and product route', async () => {
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    const fixture = TestBed.createComponent(NavigationGuide);
    fixture.detectChanges();

    const component = fixture.componentInstance as unknown as {
      mergeFilter: (sort: 'price' | 'name') => Promise<void>;
      toggleTag: (tag: string) => Promise<void>;
      replaceClearParams: () => Promise<void>;
      navigateToProduct: (id: string) => Promise<void>;
    };

    await component.mergeFilter('price');
    await component.toggleTag('signals');
    await component.replaceClearParams();
    await component.navigateToProduct('3');
    expect(navSpy).toHaveBeenCalledTimes(4);
  });
});
