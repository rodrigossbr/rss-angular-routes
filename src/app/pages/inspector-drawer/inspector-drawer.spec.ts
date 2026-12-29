import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { I18nService } from '@core/services/i18n/i18n.service';
import { vi } from 'vitest';
import { InspectorDrawer } from './inspector-drawer';

describe('InspectorDrawer', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [InspectorDrawer],
      providers: [provideRouter([])],
    }).compileComponents();
    TestBed.inject(I18nService).setLang('pt');
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should render telemetry drawer and close named outlet on click', async () => {
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    const fixture = TestBed.createComponent(InspectorDrawer);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Router Telemetry ao Vivo');

    const closeBtn = el.querySelector<HTMLButtonElement>('.drawer-header button');
    closeBtn?.click();
    await fixture.whenStable();
    expect(navSpy).toHaveBeenCalledWith([{ outlets: { inspector: null } }]);
  });
});
