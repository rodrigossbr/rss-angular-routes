import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ParamsGuide } from './params-guide';

describe('ParamsGuide', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParamsGuide],
      providers: [provideRouter([])],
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
    expect(el.textContent).toContain('Kit Arquitetura Angular 21');
    expect(el.querySelector('.highlighted-card')).toBeTruthy();

    fixture.componentRef.setInput('currency', 'USD');
    fixture.detectChanges();
    expect(el.textContent).toContain('$34.90');

    fixture.componentRef.setInput('id', '999');
    fixture.detectChanges();
    expect(el.querySelector('#specs')).toBeNull();
  });
});
