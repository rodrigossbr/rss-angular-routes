import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot } from '@angular/router';
import { I18nService } from '@core/services/i18n/i18n.service';
import { vi } from 'vitest';
import { CustomTitleStrategy } from './custom-title.strategy';

describe('CustomTitleStrategy', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should format route titles with RSS suffix, react to PT/EN switch, and handle missing title', () => {
    const i18n = TestBed.inject(I18nService);
    i18n.setLang('pt');
    const strategy = TestBed.inject(CustomTitleStrategy);
    const title = TestBed.inject(Title);
    const snapshot = {} as unknown as RouterStateSnapshot;

    vi.spyOn(strategy, 'buildTitle').mockReturnValueOnce('Guards Funcionais');
    strategy.updateTitle(snapshot);
    expect(title.getTitle()).toBe('Guards Funcionais • RSS Angular Routes');
    expect(strategy.activeTitle()).toBe('Guards Funcionais • RSS Angular Routes');

    i18n.setLang('en');
    TestBed.tick();
    expect(title.getTitle()).toBe('Functional Guards • RSS Angular Routes');
    expect(strategy.activeTitle()).toBe('Functional Guards • RSS Angular Routes');

    vi.spyOn(strategy, 'buildTitle').mockReturnValueOnce(undefined);
    strategy.updateTitle(snapshot);
    expect(title.getTitle()).toBe('RSS Angular Routes');
  });
});
