import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { I18nService } from '@core/services/i18n/i18n.service';
import {
  DemoRole,
  RouterDemoStateService,
} from '../../services/router-demo-state/router-demo-state.service';

export const demoAccessGuard: CanActivateFn = (route) => {
  const demoState = inject(RouterDemoStateService);
  const i18n = inject(I18nService);
  const router = inject(Router);
  const requiredRole = route.data['requiredRole'] as DemoRole | undefined;
  const msgs = i18n.t().guardsMessages;

  if (!demoState.isAuthenticated()) {
    demoState.setGuardMessage(msgs.unauthenticated);
    return router.createUrlTree(['/guards']);
  }

  if (requiredRole && demoState.role() !== requiredRole) {
    demoState.setGuardMessage(
      `${msgs.wrongRolePrefix} "${requiredRole}" ${msgs.wrongRoleRequired} (${msgs.wrongRoleCurrent}: "${demoState.role()}").`,
    );
    return router.createUrlTree(['/guards']);
  }

  demoState.setGuardMessage(null);
  return true;
};
