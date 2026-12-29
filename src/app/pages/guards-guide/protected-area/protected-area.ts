import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '@core/services/i18n/i18n.service';
import { RouterDemoStateService } from '@core/services/router-demo-state/router-demo-state.service';

@Component({
  selector: 'app-protected-area',
  template: `
    <section class="rss-card">
      <div class="rss-card-header">
        <div>
          <span class="rss-badge rss-badge-success">{{ i18n.t().guards.protectedBadge }}</span>
          <h3 class="rss-card-title" style="margin-top: 0.4rem">
            {{ i18n.t().guards.protectedTitle }}
          </h3>
          <p class="rss-card-subtitle">
            {{ i18n.t().guards.protectedSubtitleBefore }}<code>demoAccessGuard</code
            >{{ i18n.t().guards.protectedSubtitleMiddle
            }}<code>isAuthenticated === true</code> &amp;
            <code>role === '{{ demoState.role() }}'</code
            >{{ i18n.t().guards.protectedSubtitleAfter }}
          </p>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProtectedArea {
  protected readonly demoState = inject(RouterDemoStateService);
  protected readonly i18n = inject(I18nService);
}
