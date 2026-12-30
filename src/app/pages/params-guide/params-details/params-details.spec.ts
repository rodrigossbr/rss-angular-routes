import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ROUTES_I18N_CONFIG } from '@core/services/i18n/routes-i18n.config';
import { provideRssI18nTranslate } from '@rssbr/i18n-translate';
import { ParamsDetails } from './params-details';

describe('ParamsDetails', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParamsDetails],
      providers: [provideRouter([]), provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    }).compileComponents();
  });

  it('should display inherited parent :id param and product details', () => {
    const fixture = TestBed.createComponent(ParamsDetails);
    fixture.componentRef.setInput('id', '2');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('/params/2/details');
    expect(el.textContent).toContain('Monitor Ultrawide 34 QHD');
  });
});
