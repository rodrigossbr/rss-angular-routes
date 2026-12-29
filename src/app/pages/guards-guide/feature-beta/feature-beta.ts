import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '@core/services/i18n/i18n.service';

@Component({
  selector: 'app-feature-beta',
  template: `
    <section class="rss-card" style="border-left: 4px solid var(--rss-emerald)">
      <span class="rss-badge rss-badge-success">{{ i18n.t().guards.betaBadge }}</span>
      <h3 class="rss-card-title">
        {{ i18n.t().guards.betaTitleBefore }}<code>FeatureBeta</code
        >{{ i18n.t().guards.betaTitleMiddle }}<code>/guards/feature</code>
      </h3>
      <p class="rss-card-subtitle">
        {{ i18n.t().guards.betaSubtitleBefore
        }}<strong>{{ i18n.t().guards.betaSubtitleStrong }}</strong
        >{{ i18n.t().guards.betaSubtitleMiddle1 }}<code>featureFlagGuard</code
        >{{ i18n.t().guards.betaSubtitleMiddle2 }}<code>true</code
        >{{ i18n.t().guards.betaSubtitleAfter }}
      </p>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureBeta {
  protected readonly i18n = inject(I18nService);
}
