import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CATALOG_PRODUCTS } from '@core/models/product.model';
import { ROUTES_I18N_CONFIG } from '@core/services/i18n/routes-i18n.config';
import { provideRssI18nTranslate, RssI18nTranslateService } from '@rssbr/i18n-translate';
import { FeatureBeta } from '../guards-guide/feature-beta/feature-beta';
import { FeatureStable } from '../guards-guide/feature-stable/feature-stable';
import { ProtectedArea } from '../guards-guide/protected-area/protected-area';
import { NotFound } from '../not-found/not-found';
import { ResolversGuide } from './resolvers-guide';

describe('ResolversGuide & Auxiliary Pages', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [ResolversGuide, ProtectedArea, FeatureBeta, FeatureStable, NotFound],
      providers: [provideRouter([]), provideRssI18nTranslate(ROUTES_I18N_CONFIG)],
    }).compileComponents();
    await TestBed.inject(RssI18nTranslateService).setLang('pt');
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should render resolved product and fallback when product is null', () => {
    const fixture = TestBed.createComponent(ResolversGuide);
    fixture.componentRef.setInput('id', '1');
    fixture.componentRef.setInput('resolvedProduct', CATALOG_PRODUCTS[0]);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Notebook Dev Pro 16');

    fixture.componentRef.setInput('id', '999');
    fixture.componentRef.setInput('resolvedProduct', null);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('não encontrado');
  });

  it('should render ProtectedArea, FeatureBeta, FeatureStable, and NotFound cleanly', () => {
    const protectedFix = TestBed.createComponent(ProtectedArea);
    protectedFix.detectChanges();
    expect((protectedFix.nativeElement as HTMLElement).textContent).toContain(
      'Área Administrativa',
    );

    const betaFix = TestBed.createComponent(FeatureBeta);
    betaFix.detectChanges();
    expect((betaFix.nativeElement as HTMLElement).textContent).toContain('FeatureBeta');

    const stableFix = TestBed.createComponent(FeatureStable);
    stableFix.detectChanges();
    expect((stableFix.nativeElement as HTMLElement).textContent).toContain('FeatureStable');

    const notFoundFix = TestBed.createComponent(NotFound);
    notFoundFix.detectChanges();
    expect((notFoundFix.nativeElement as HTMLElement).textContent).toContain('HTTP 404');
  });
});
