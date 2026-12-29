import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { I18nService } from '@core/services/i18n/i18n.service';
import { RouterTelemetryService } from '@core/services/router-telemetry/router-telemetry.service';
import { ThemeService } from '@core/services/theme/theme.service';
import { CustomTitleStrategy } from '@core/strategies/custom-title/custom-title.strategy';
import pkg from '../../../../../package.json';

interface GuideNavItem {
  readonly label: string;
  readonly path: string;
  readonly badge: string;
}

@Component({
  selector: 'app-shell',
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppShell {
  protected readonly router = inject(Router);
  protected readonly theme = inject(ThemeService);
  protected readonly i18n = inject(I18nService);
  protected readonly telemetry = inject(RouterTelemetryService);
  protected readonly titleStrategy = inject(CustomTitleStrategy);

  protected readonly appVersion = pkg.version;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly mobileMenuOpen = signal(false);

  protected readonly inspectorOpen = computed(() =>
    this.telemetry.currentUrl().includes('(inspector:'),
  );

  protected readonly navItems = computed<readonly GuideNavItem[]>(() => {
    const nav = this.i18n.t().shell.nav;
    return [
      { label: nav.overview, path: '/overview', badge: 'Router' },
      { label: nav.navigation, path: '/navigation', badge: 'API' },
      { label: nav.params, path: '/params/1', badge: 'Signals' },
      { label: nav.guards, path: '/guards', badge: 'RBAC' },
      { label: nav.resolvers, path: '/resolvers/1', badge: 'Async' },
      { label: nav.notFound, path: '/rota-inexistente', badge: '**' },
    ];
  });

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
