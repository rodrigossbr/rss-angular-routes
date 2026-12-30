import { TestBed } from '@angular/core/testing';
import {
  provideRssI18nTranslate,
  RssI18nTranslateService,
  RssI18nTranslateUtils,
} from '@rssbr/i18n-translate';
import RoutesEnDictionary from './en.i18n';
import RoutesPtDictionary from './pt.i18n';
import { ROUTES_I18N_CONFIG } from './routes-i18n.config';

describe('Routes i18n (@rssbr/i18n-translate)', () => {
  const originalHref = window.location.href;

  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', originalHref);
  });

  it('should keep PT and EN dictionaries 100% in sync (keys and placeholders)', () => {
    expect(() => {
      RssI18nTranslateUtils.assertIntegrity(
        { pt: RoutesPtDictionary, en: RoutesEnDictionary },
        'pt',
      );
    }).not.toThrow();
  });

  it('should toggle between PT and EN, update <html lang>, and interpolate parameters', async () => {
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    });

    const service = TestBed.inject(RssI18nTranslateService);
    await service.setLang('pt');
    TestBed.tick();

    expect(service.lang()).toBe('pt');
    expect(document.documentElement.lang).toBe('pt-BR');
    expect(service.t('shell.nav.overview')).toBe('Visão Geral');
    expect(service.t('routeTitles.guards')).toBe('Guards Funcionais');
    expect(
      service.t('guardsMessages.wrongRole', { required: 'admin', current: 'viewer' }),
    ).toContain('role "admin"');

    await service.toggleLang();
    TestBed.tick();

    expect(service.lang()).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(service.t('shell.nav.overview')).toBe('Overview');
    expect(service.t('routeTitles.guards')).toBe('Functional Guards');
    expect(
      service.t('guardsMessages.wrongRole', { required: 'admin', current: 'viewer' }),
    ).toContain('role "admin" required');
  });

  it('should prioritize ?lang=en over persisted PT preference and sync URL on toggle', async () => {
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    });
    const first = TestBed.inject(RssI18nTranslateService);
    await first.setLang('pt');
    TestBed.resetTestingModule();

    window.history.replaceState(null, '', '/?lang=en');
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    });
    const second = TestBed.inject(RssI18nTranslateService);
    TestBed.tick();

    expect(second.lang()).toBe('en');
    expect(document.documentElement.lang).toBe('en');

    await second.toggleLang();
    expect(second.lang()).toBe('pt');
    expect(window.location.search).toBe('?lang=pt');
  });

  it('should normalize ?lang=pt-BR over persisted EN preference and ignore invalid values', async () => {
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    });
    const first = TestBed.inject(RssI18nTranslateService);
    await first.setLang('en');
    TestBed.resetTestingModule();

    window.history.replaceState(null, '', '/?lang=pt-BR');
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    });
    const second = TestBed.inject(RssI18nTranslateService);
    expect(second.lang()).toBe('pt');

    TestBed.resetTestingModule();
    window.history.replaceState(null, '', '/?lang=fr');
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    });
    const third = TestBed.inject(RssI18nTranslateService);
    expect(third.lang()).toBe('pt');
  });
});
