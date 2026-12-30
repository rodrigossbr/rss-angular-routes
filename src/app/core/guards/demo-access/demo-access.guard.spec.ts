import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { ROUTES_I18N_CONFIG } from '@core/services/i18n/routes-i18n.config';
import { provideRssI18nTranslate, RssI18nTranslateService } from '@rssbr/i18n-translate';
import { RouterDemoStateService } from '../../services/router-demo-state/router-demo-state.service';
import { demoAccessGuard } from './demo-access.guard';

describe('demoAccessGuard', () => {
  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    });
    await TestBed.inject(RssI18nTranslateService).setLang('pt');
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should enforce authentication and requiredRole, returning UrlTree on denial', () => {
    const demoState = TestBed.inject(RouterDemoStateService);
    const route = { data: { requiredRole: 'admin' } } as unknown as ActivatedRouteSnapshot;
    const state = { url: '/guards/protected' } as unknown as RouterStateSnapshot;

    demoState.toggleAuthenticated();
    const unauth = TestBed.runInInjectionContext(() => demoAccessGuard(route, state));
    expect(unauth instanceof UrlTree).toBe(true);
    expect(demoState.lastGuardMessage()).toContain('Usuário Autenticado');

    demoState.toggleAuthenticated();
    const wrongRole = TestBed.runInInjectionContext(() => demoAccessGuard(route, state));
    expect(wrongRole instanceof UrlTree).toBe(true);
    expect(demoState.lastGuardMessage()).toContain('role "admin"');

    demoState.setRole('admin');
    expect(TestBed.runInInjectionContext(() => demoAccessGuard(route, state))).toBe(true);
    expect(demoState.lastGuardMessage()).toBeNull();
  });
});
