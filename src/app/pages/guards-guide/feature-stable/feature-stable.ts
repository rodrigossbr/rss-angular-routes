import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RssI18nTranslatePipe } from '@rssbr/i18n-translate';

@Component({
  selector: 'app-feature-stable',
  imports: [RssI18nTranslatePipe],
  template: `
    <section class="rss-card" style="border-left: 4px solid var(--rss-info)">
      <span class="rss-badge rss-badge-info">{{ 'guards.stableBadge' | i18nTranslate }}</span>
      <h3 class="rss-card-title">
        {{ 'guards.stableTitleBefore' | i18nTranslate }}<code>FeatureStable</code
        >{{ 'guards.stableTitleMiddle' | i18nTranslate }}<code>/guards/feature</code>
      </h3>
      <p class="rss-card-subtitle">
        {{ 'guards.stableSubtitleBefore' | i18nTranslate
        }}<strong>{{ 'guards.stableSubtitleStrong' | i18nTranslate }}</strong
        >{{ 'guards.stableSubtitleMiddle' | i18nTranslate }}<code>canMatch</code
        >{{ 'guards.stableSubtitleAfter' | i18nTranslate }}
      </p>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureStable {}
