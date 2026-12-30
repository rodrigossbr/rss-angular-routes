import { RssI18nKey } from '@rssbr/i18n-translate';

export interface GuideNavItem {
  readonly labelKey: RssI18nKey;
  readonly path: string;
  readonly badge: string;
}
