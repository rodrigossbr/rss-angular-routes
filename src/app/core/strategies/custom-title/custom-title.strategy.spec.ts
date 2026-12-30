import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot } from '@angular/router';
import { ROUTES_I18N_CONFIG } from '@core/services/i18n/routes-i18n.config';
import { provideRssI18nTranslate, RssI18nTranslateService } from '@rssbr/i18n-translate';
import { vi } from 'vitest';
import { CustomTitleStrategy } from './custom-title.strategy';

describe('CustomTitleStrategy', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    });
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should format route titles with RSS suffix, react to PT/EN switch, and handle missing title', async () => {
    const i18n = TestBed.inject(RssI18nTranslateService);
    await i18n.setLang('pt');
    const strategy = TestBed.inject(CustomTitleStrategy);
    const title = TestBed.inject(Title);
    const snapshot = {} as unknown as RouterStateSnapshot;

    vi.spyOn(strategy, 'buildTitle').mockReturnValueOnce('routeTitles.guards');
    strategy.updateTitle(snapshot);
    expect(title.getTitle()).toBe('Guards Funcionais • RSS Angular Routes');
    expect(strategy.activeTitle()).toBe('Guards Funcionais • RSS Angular Routes');

    await i18n.setLang('en');
    TestBed.tick();
    expect(title.getTitle()).toBe('Functional Guards • RSS Angular Routes');
    expect(strategy.activeTitle()).toBe('Functional Guards • RSS Angular Routes');

    vi.spyOn(strategy, 'buildTitle').mockReturnValueOnce('Custom Title');
    strategy.updateTitle(snapshot);
    expect(title.getTitle()).toBe('Custom Title • RSS Angular Routes');

    vi.spyOn(strategy, 'buildTitle').mockReturnValueOnce(undefined);
    strategy.updateTitle(snapshot);
    expect(title.getTitle()).toBe('RSS Angular Routes');
  });
});
