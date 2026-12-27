import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  DemoRole,
  RouterDemoStateService,
} from '@core/services/router-demo-state/router-demo-state.service';
import { CodeSnippet } from '@shared/components/code-snippet/code-snippet';

@Component({
  selector: 'app-guards-guide',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, CodeSnippet],
  templateUrl: './guards-guide.html',
  styleUrl: './guards-guide.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuardsGuide {
  protected readonly demoState = inject(RouterDemoStateService);
  private readonly router = inject(Router);

  protected readonly roles: readonly DemoRole[] = ['viewer', 'editor', 'admin'];

  protected readonly canMatchSnippet = `// Duas rotas com o MESMO path ('feature') diferenciadas por canMatch!
{
  path: 'feature',
  canMatch: [featureFlagGuard], // Se retornar false, o Angular pula o chunk e testa a próxima rota
  loadComponent: () => import('./feature-beta/feature-beta').then((m) => m.FeatureBeta),
},
{
  path: 'feature',
  loadComponent: () => import('./feature-stable/feature-stable').then((m) => m.FeatureStable),
}`;

  protected readonly guardsSnippet = `// Guard funcional moderno (CanActivateFn) retornando UrlTree para redirecionamento seguro
export const demoAccessGuard: CanActivateFn = (route) => {
  const demoState = inject(RouterDemoStateService);
  const router = inject(Router);
  const requiredRole = route.data['requiredRole'] as DemoRole | undefined;

  if (!demoState.isAuthenticated() || (requiredRole && demoState.role() !== requiredRole)) {
    return router.createUrlTree(['/guards']);
  }
  return true;
};`;

  protected async reloadFeatureRoute(): Promise<void> {
    await this.router.navigateByUrl('/guards', { skipLocationChange: true });
    await this.router.navigate(['/guards/feature']);
  }
}
