import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import {
  DemoRole,
  RouterDemoStateService,
} from '../../services/router-demo-state/router-demo-state.service';

export const demoAccessGuard: CanActivateFn = (route) => {
  const demoState = inject(RouterDemoStateService);
  const router = inject(Router);
  const requiredRole = route.data['requiredRole'] as DemoRole | undefined;

  if (!demoState.isAuthenticated()) {
    demoState.setGuardMessage(
      'canActivate bloqueou /guards/protected: ative "Usuário Autenticado" no painel de controle para liberar.',
    );
    return router.createUrlTree(['/guards']);
  }

  if (requiredRole && demoState.role() !== requiredRole) {
    demoState.setGuardMessage(
      `canActivate bloqueou /guards/protected: role "${requiredRole}" obrigatória (atual: "${demoState.role()}").`,
    );
    return router.createUrlTree(['/guards']);
  }

  demoState.setGuardMessage(null);
  return true;
};
