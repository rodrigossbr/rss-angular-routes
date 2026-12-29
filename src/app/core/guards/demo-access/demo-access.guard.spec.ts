import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { I18nService } from '@core/services/i18n/i18n.service';
import { RouterDemoStateService } from '../../services/router-demo-state/router-demo-state.service';
import { demoAccessGuard } from './demo-access.guard';

describe('demoAccessGuard', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });
    TestBed.inject(I18nService).setLang('pt');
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
