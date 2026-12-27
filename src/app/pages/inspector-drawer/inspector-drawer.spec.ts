import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { InspectorDrawer } from './inspector-drawer';

describe('InspectorDrawer', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InspectorDrawer],
      providers: [provideRouter([])],
    }).compileComponents();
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
