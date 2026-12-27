import { TestBed } from '@angular/core/testing';
import { Route, UrlSegment } from '@angular/router';
import { RouterDemoStateService } from '../../services/router-demo-state/router-demo-state.service';
import { featureFlagGuard } from './feature-flag.guard';

describe('featureFlagGuard', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should reflect betaFeatureEnabled signal for canMatch', () => {
    const demoState = TestBed.inject(RouterDemoStateService);
    const route: Route = { path: 'feature' };
    const segments: UrlSegment[] = [];

    expect(TestBed.runInInjectionContext(() => featureFlagGuard(route, segments))).toBe(false);
    demoState.toggleBetaFeature();
    expect(TestBed.runInInjectionContext(() => featureFlagGuard(route, segments))).toBe(true);
  });
});
