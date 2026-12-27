import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { AppShell } from './app-shell';

@Component({ template: '' })
class DummyRoute {}

describe('AppShell', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [AppShell],
      providers: [
        provideRouter([
          { path: 'overview', component: DummyRoute },
          { path: 'telemetry', outlet: 'inspector', component: DummyRoute },
        ]),
      ],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should toggle theme, mobile menu, and inspector named outlet', async () => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(AppShell);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('RSS Angular Routes');

    const menuBtn = el.querySelector<HTMLButtonElement>('.mobile-only');
    menuBtn?.click();
    fixture.detectChanges();
    expect(el.querySelector('.docs-sidebar.open')).toBeTruthy();

    const brand = el.querySelector<HTMLAnchorElement>('.brand-link');
    brand?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(el.querySelector('.docs-sidebar.open')).toBeNull();

    const outletBtn = el.querySelector<HTMLButtonElement>('.outlet-btn');
    outletBtn?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toContain('(inspector:telemetry)');

    outletBtn?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).not.toContain('(inspector:telemetry)');

    const themeBtn = el.querySelector<HTMLButtonElement>('.theme-toggle-btn');
    themeBtn?.click();
    fixture.detectChanges();
    expect(document.documentElement.classList.contains('light-theme')).toBe(true);

    themeBtn?.click();
    fixture.detectChanges();
    expect(document.documentElement.classList.contains('light-theme')).toBe(false);
  });
});
