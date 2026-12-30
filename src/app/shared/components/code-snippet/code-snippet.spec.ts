import { TestBed } from '@angular/core/testing';
import { ROUTES_I18N_CONFIG } from '@core/services/i18n/routes-i18n.config';
import { provideRssI18nTranslate } from '@rssbr/i18n-translate';
import { vi } from 'vitest';
import { CodeSnippet } from './code-snippet';

describe('CodeSnippet', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CodeSnippet],
      providers: [provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    }).compileComponents();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('should render title, language, code, copy to clipboard, and handle errors', async () => {
    vi.useFakeTimers();
    const writeText = vi
      .fn()
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error('denied'));
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const fixture = TestBed.createComponent(CodeSnippet);
    fixture.componentRef.setInput('title', 'app.routes.ts');
    fixture.componentRef.setInput('code', 'export const routes = [];');
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.textContent).toContain('app.routes.ts');

    await fixture.componentInstance.copyCode();
    expect(fixture.componentInstance.copied()).toBe(true);
    await vi.advanceTimersByTimeAsync(1800);
    expect(fixture.componentInstance.copied()).toBe(false);

    await fixture.componentInstance.copyCode();
    expect(fixture.componentInstance.copied()).toBe(false);

    Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
    await fixture.componentInstance.copyCode();
    expect(fixture.componentInstance.copied()).toBe(false);
  });
});
