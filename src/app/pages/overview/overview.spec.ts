import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ROUTES_I18N_CONFIG } from '@core/services/i18n/routes-i18n.config';
import { provideRssI18nTranslate } from '@rssbr/i18n-translate';
import { vi } from 'vitest';
import { Overview } from './overview';

describe('Overview', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Overview],
      providers: [provideRouter([]), provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    }).compileComponents();
  });

  it('should render module cards and open telemetry named outlet', async () => {
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    const fixture = TestBed.createComponent(Overview);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.module-card')).toHaveLength(6);

    const btn = el.querySelector<HTMLButtonElement>('.hero-card button');
    btn?.click();
    await fixture.whenStable();
    expect(navSpy).toHaveBeenCalledWith([{ outlets: { inspector: 'telemetry' } }]);
  });
});
