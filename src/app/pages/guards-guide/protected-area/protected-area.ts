import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterDemoStateService } from '@core/services/router-demo-state/router-demo-state.service';

@Component({
  selector: 'app-protected-area',
  template: `
    <section class="rss-card">
      <div class="rss-card-header">
        <div>
          <span class="rss-badge rss-badge-success">canActivate: APROVADO</span>
          <h3 class="rss-card-title" style="margin-top: 0.4rem">Área Administrativa Liberada</h3>
          <p class="rss-card-subtitle">
            O <code>demoAccessGuard</code> validou <code>isAuthenticated === true</code> e
            <code>role === '{{ demoState.role() }}'</code> antes de ativar esta rota.
          </p>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProtectedArea {
  protected readonly demoState = inject(RouterDemoStateService);
}
