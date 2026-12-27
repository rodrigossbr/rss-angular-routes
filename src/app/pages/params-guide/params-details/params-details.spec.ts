import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ParamsDetails } from './params-details';

describe('ParamsDetails', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParamsDetails],
      providers: [provideRouter([])],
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
