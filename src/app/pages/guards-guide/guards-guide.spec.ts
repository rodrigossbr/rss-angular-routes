import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ROUTES_I18N_CONFIG } from '@core/services/i18n/routes-i18n.config';
import { provideRssI18nTranslate } from '@rssbr/i18n-translate';
import { vi } from 'vitest';
import { GuardsGuide } from './guards-guide';

describe('GuardsGuide', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [GuardsGuide],
      providers: [provideRouter([]), provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should render sandbox controls and reload canMatch feature route', async () => {
    const router = TestBed.inject(Router);
    const navByUrlSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    const navSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    const fixture = TestBed.createComponent(GuardsGuide);
    fixture.detectChanges();

    const component = fixture.componentInstance as unknown as {
      reloadFeatureRoute: () => Promise<void>;
    };
    await component.reloadFeatureRoute();
    expect(navByUrlSpy).toHaveBeenCalledWith('/guards', { skipLocationChange: true });
    expect(navSpy).toHaveBeenCalledWith(['/guards/feature']);
  });
});
