import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core/services/i18n/i18n.service';
import { UnsavedEditor } from './unsaved-editor';

describe('UnsavedEditor', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.inject(I18nService).setLang('pt');
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should track dirty state, notify when blocked, save, and discard changes', () => {
    const fixture = TestBed.createComponent(UnsavedEditor);
    fixture.detectChanges();

    const component = fixture.componentInstance;
    expect(component.hasUnsavedChanges()).toBe(false);

    const input = (fixture.nativeElement as HTMLElement).querySelector<HTMLInputElement>('input');
    if (input) {
      input.value = 'Texto editado';
      input.dispatchEvent(new Event('input'));
    }
    fixture.detectChanges();
    expect(component.hasUnsavedChanges()).toBe(true);

    component.notifyNavigationBlocked();
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Navegação bloqueada');

    const saveBtn = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      '.rss-btn-primary',
    );
    saveBtn?.click();
    fixture.detectChanges();
    expect(component.hasUnsavedChanges()).toBe(false);

    const discardBtn = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      '.rss-btn-secondary',
    );
    discardBtn?.click();
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('descartadas');
  });
});
