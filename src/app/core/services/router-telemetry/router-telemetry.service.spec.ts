import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ROUTES_I18N_CONFIG } from '@core/services/i18n/routes-i18n.config';
import { provideRssI18nTranslate } from '@rssbr/i18n-translate';
import { of } from 'rxjs';
import { RouterTelemetryService } from './router-telemetry.service';

@Component({ template: '' })
class DummyRoute {}

describe('RouterTelemetryService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRssI18nTranslate(ROUTES_I18N_CONFIG),
        provideRouter([
          { path: 'a', component: DummyRoute, resolve: { data: () => of('ok') } },
          { path: 'blocked', component: DummyRoute, canActivate: [() => false] },
          {
            path: 'error',
            component: DummyRoute,
            resolve: {
              data: () => {
                throw new Error('boom');
              },
            },
          },
        ]),
      ],
    });
  });

  it('should capture Router lifecycle events, timing, cancel, error, and clear log', async () => {
    const telemetry = TestBed.inject(RouterTelemetryService);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/a');
    expect(telemetry.currentUrl()).toBe('/a');
    expect(telemetry.isNavigating()).toBe(false);
    expect(telemetry.lastDurationMs()).not.toBeNull();
    expect(telemetry.eventsLog().some((e) => e.type === 'ResolveStart')).toBe(true);
    expect(telemetry.eventsLog().some((e) => e.type === 'NavigationEnd')).toBe(true);

    await router.navigateByUrl('/blocked');
    expect(telemetry.eventsLog().some((e) => e.type === 'NavigationCancel')).toBe(true);

    await expect(router.navigateByUrl('/error')).rejects.toThrow('boom');
    expect(telemetry.eventsLog().some((e) => e.type === 'NavigationError')).toBe(true);

    telemetry.clearLog();
    expect(telemetry.eventsLog()).toEqual([]);
  });
});
