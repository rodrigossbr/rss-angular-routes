import { isDevMode } from '@angular/core';
import { RssI18nTranslateConfig } from '@rssbr/i18n-translate';
import RoutesEnDictionary from './en.i18n';
import RoutesPtDictionary from './pt.i18n';

export const ROUTES_I18N_CONFIG: Partial<RssI18nTranslateConfig> = {
  defaultLang: 'pt',
  fallbackLang: 'en',
  supportedLangs: ['pt', 'en'],
  storage: 'local',
  storageKey: 'rss-angular-routes:lang',
  syncTabs: true,
  urlParam: 'lang',
  detectBrowserLang: true,
  updateDocumentLang: true,
  htmlLangMap: { pt: 'pt-BR', en: 'en' },
  integrityCheck: isDevMode() ? 'error' : 'warn',
  dictionaries: {
    pt: RoutesPtDictionary,
    en: RoutesEnDictionary,
  },
};
