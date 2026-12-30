import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RssI18nTranslatePipe } from '@rssbr/i18n-translate';

@Component({
  selector: 'app-feature-beta',
  imports: [RssI18nTranslatePipe],
  template: `
    <section class="rss-card" style="border-left: 4px solid var(--rss-emerald)">
      <span class="rss-badge rss-badge-success">{{ 'guards.betaBadge' | i18nTranslate }}</span>
      <h3 class="rss-card-title">
        {{ 'guards.betaTitleBefore' | i18nTranslate }}<code>FeatureBeta</code
        >{{ 'guards.betaTitleMiddle' | i18nTranslate }}<code>/guards/feature</code>
      </h3>
      <p class="rss-card-subtitle">
        {{ 'guards.betaSubtitleBefore' | i18nTranslate
        }}<strong>{{ 'guards.betaSubtitleStrong' | i18nTranslate }}</strong
        >{{ 'guards.betaSubtitleMiddle1' | i18nTranslate }}<code>featureFlagGuard</code
        >{{ 'guards.betaSubtitleMiddle2' | i18nTranslate }}<code>true</code
        >{{ 'guards.betaSubtitleAfter' | i18nTranslate }}
      </p>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureBeta {}
