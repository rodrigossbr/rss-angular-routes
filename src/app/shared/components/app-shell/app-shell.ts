import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { GuideNavItem } from '@core/models/guide-nav-item.model';
import { RouterTelemetryService } from '@core/services/router-telemetry/router-telemetry.service';
import { ThemeService } from '@core/services/theme/theme.service';
import { CustomTitleStrategy } from '@core/strategies/custom-title/custom-title.strategy';
import { RssI18nTranslatePipe, RssI18nTranslateService } from '@rssbr/i18n-translate';
import pkg from '../../../../../package.json';

@Component({
  selector: 'app-shell',
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive, RouterOutlet, RssI18nTranslatePipe],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppShell {
  protected readonly router = inject(Router);
  protected readonly theme = inject(ThemeService);
  protected readonly i18n = inject(RssI18nTranslateService);
  protected readonly telemetry = inject(RouterTelemetryService);
  protected readonly titleStrategy = inject(CustomTitleStrategy);

  protected readonly appVersion = pkg.version;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly mobileMenuOpen = signal(false);
  protected readonly isPt = computed(() => this.i18n.lang() === 'pt');

  protected readonly inspectorOpen = computed(() =>
    this.telemetry.currentUrl().includes('(inspector:'),
  );

  protected readonly navItems: readonly GuideNavItem[] = [
    { labelKey: 'shell.nav.overview', path: '/overview', badge: 'Router' },
    { labelKey: 'shell.nav.navigation', path: '/navigation', badge: 'API' },
    { labelKey: 'shell.nav.params', path: '/params/1', badge: 'Signals' },
    { labelKey: 'shell.nav.guards', path: '/guards', badge: 'RBAC' },
    { labelKey: 'shell.nav.resolvers', path: '/resolvers/1', badge: 'Async' },
    { labelKey: 'shell.nav.notFound', path: '/rota-inexistente', badge: '**' },
  ];

  protected async toggleLang(): Promise<void> {
    await this.i18n.toggleLang();
  }

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  protected async toggleInspectorOutlet(): Promise<void> {
    const nextOutlet = this.inspectorOpen() ? null : 'telemetry';
    await this.router.navigate([{ outlets: { inspector: nextOutlet } }]);
  }
}
