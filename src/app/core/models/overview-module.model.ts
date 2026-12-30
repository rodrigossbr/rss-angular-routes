import { RssI18nKey } from '@rssbr/i18n-translate';

export interface OverviewModuleItem {
  readonly key: string;
  readonly titleKey: RssI18nKey;
  readonly badgeKey: RssI18nKey;
  readonly routeKey: RssI18nKey;
  readonly descriptionKey: RssI18nKey;
}
