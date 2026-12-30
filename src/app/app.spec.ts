import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ROUTES_I18N_CONFIG } from '@core/services/i18n/routes-i18n.config';
import { provideRssI18nTranslate } from '@rssbr/i18n-translate';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    }).compileComponents();
  });

  it('should render AppShell root', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('app-shell')).toBeTruthy();
  });
});
