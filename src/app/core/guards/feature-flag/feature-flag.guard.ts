import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { RouterDemoStateService } from '../../services/router-demo-state/router-demo-state.service';

export const featureFlagGuard: CanMatchFn = () => {
  const demoState = inject(RouterDemoStateService);
  return demoState.betaFeatureEnabled();
};
