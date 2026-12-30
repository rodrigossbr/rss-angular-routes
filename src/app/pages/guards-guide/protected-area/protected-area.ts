import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterDemoStateService } from '@core/services/router-demo-state/router-demo-state.service';
import { RssI18nTranslatePipe } from '@rssbr/i18n-translate';

@Component({
  selector: 'app-protected-area',
  imports: [RssI18nTranslatePipe],
  template: `
    <section class="rss-card">
      <div class="rss-card-header">
        <div>
          <span class="rss-badge rss-badge-success">{{
            'guards.protectedBadge' | i18nTranslate
          }}</span>
          <h3 class="rss-card-title" style="margin-top: 0.4rem">
            {{ 'guards.protectedTitle' | i18nTranslate }}
          </h3>
          <p class="rss-card-subtitle">
            {{ 'guards.protectedSubtitleBefore' | i18nTranslate }}<code>demoAccessGuard</code
            >{{ 'guards.protectedSubtitleMiddle' | i18nTranslate
            }}<code>isAuthenticated === true</code> &amp;
            <code>role === '{{ demoState.role() }}'</code
            >{{ 'guards.protectedSubtitleAfter' | i18nTranslate }}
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
