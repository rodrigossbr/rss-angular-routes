import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { RssI18nTranslateService } from '@rssbr/i18n-translate';
import {
  DemoRole,
  RouterDemoStateService,
} from '../../services/router-demo-state/router-demo-state.service';

export const demoAccessGuard: CanActivateFn = (route) => {
  const demoState = inject(RouterDemoStateService);
  const i18n = inject(RssI18nTranslateService);
  const router = inject(Router);
  const requiredRole = route.data['requiredRole'] as DemoRole | undefined;

  if (!demoState.isAuthenticated()) {
    demoState.setGuardMessage(i18n.t('guardsMessages.unauthenticated'));
    return router.createUrlTree(['/guards']);
  }

  if (requiredRole && demoState.role() !== requiredRole) {
    demoState.setGuardMessage(
      i18n.t('guardsMessages.wrongRole', {
        required: requiredRole,
        current: demoState.role(),
      }),
    );
    return router.createUrlTree(['/guards']);
  }

  demoState.setGuardMessage(null);
  return true;
};
