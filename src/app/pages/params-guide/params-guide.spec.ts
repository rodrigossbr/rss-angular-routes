import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ROUTES_I18N_CONFIG } from '@core/services/i18n/routes-i18n.config';
import { provideRssI18nTranslate } from '@rssbr/i18n-translate';
import { ParamsGuide } from './params-guide';

describe('ParamsGuide', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParamsGuide],
      providers: [provideRouter([]), provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    }).compileComponents();
  });

  it('should render bound route inputs in BRL and USD and handle unknown id', () => {
    const fixture = TestBed.createComponent(ParamsGuide);
    fixture.componentRef.setInput('id', '1');
    fixture.componentRef.setInput('currency', 'BRL');
    fixture.componentRef.setInput('highlight', true);
    fixture.componentRef.setInput('sectionLabel', 'Catálogo');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Notebook Dev Pro 16');
    expect(el.querySelector('.highlighted-card')).toBeTruthy();

    fixture.componentRef.setInput('currency', 'USD');
    fixture.detectChanges();
    expect(el.textContent).toContain('$1,699.90');

    fixture.componentRef.setInput('id', '999');
    fixture.detectChanges();
    expect(el.querySelector('#specs')).toBeNull();
  });
});
