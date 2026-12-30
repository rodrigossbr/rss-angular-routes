import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  PreloadAllModules,
  provideRouter,
  TitleStrategy,
  withComponentInputBinding,
  withInMemoryScrolling,
  withPreloading,
  withRouterConfig,
  withViewTransitions,
} from '@angular/router';
import { ROUTES_I18N_CONFIG } from '@core/services/i18n/routes-i18n.config';
import { CustomTitleStrategy } from '@core/strategies/custom-title/custom-title.strategy';
import { provideRssI18nTranslate, RssI18nTranslateService } from '@rssbr/i18n-translate';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRssI18nTranslate(ROUTES_I18N_CONFIG),
    provideAppInitializer(() => inject(RssI18nTranslateService).init()),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withViewTransitions(),
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      }),
      withRouterConfig({
        paramsInheritanceStrategy: 'always',
      }),
      withPreloading(PreloadAllModules),
    ),
    { provide: TitleStrategy, useClass: CustomTitleStrategy },
  ],
};
