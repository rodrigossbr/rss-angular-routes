import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '@core/services/i18n/i18n.service';

@Component({
  selector: 'app-feature-stable',
  template: `
    <section class="rss-card" style="border-left: 4px solid var(--rss-info)">
      <span class="rss-badge rss-badge-info">{{ i18n.t().guards.stableBadge }}</span>
      <h3 class="rss-card-title">
        {{ i18n.t().guards.stableTitleBefore }}<code>FeatureStable</code
        >{{ i18n.t().guards.stableTitleMiddle }}<code>/guards/feature</code>
      </h3>
      <p class="rss-card-subtitle">
        {{ i18n.t().guards.stableSubtitleBefore
        }}<strong>{{ i18n.t().guards.stableSubtitleStrong }}</strong
        >{{ i18n.t().guards.stableSubtitleMiddle }}<code>canMatch</code
        >{{ i18n.t().guards.stableSubtitleAfter }}
      </p>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureStable {
  protected readonly i18n = inject(I18nService);
}
