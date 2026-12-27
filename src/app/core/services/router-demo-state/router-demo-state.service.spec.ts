import { TestBed } from '@angular/core/testing';
import { RouterDemoStateService } from './router-demo-state.service';

describe('RouterDemoStateService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should manage auth, role, beta feature flag, resolver delay, and guard message', () => {
    const service = TestBed.inject(RouterDemoStateService);

    expect(service.isAuthenticated()).toBe(true);
    expect(service.role()).toBe('viewer');
    expect(service.betaFeatureEnabled()).toBe(false);
    expect(service.resolverDelayMs()).toBe(350);

    service.toggleAuthenticated();
    expect(service.isAuthenticated()).toBe(false);

    service.setRole('admin');
    expect(service.role()).toBe('admin');

    service.toggleBetaFeature();
    expect(service.betaFeatureEnabled()).toBe(true);

    service.setResolverDelay(900);
    expect(service.resolverDelayMs()).toBe(900);

    service.setGuardMessage('Blocked');
    expect(service.lastGuardMessage()).toBe('Blocked');
  });
});
