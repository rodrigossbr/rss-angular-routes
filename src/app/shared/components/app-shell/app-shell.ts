import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { RouterTelemetryService } from '@core/services/router-telemetry/router-telemetry.service';
import { ThemeService } from '@core/services/theme/theme.service';
import { CustomTitleStrategy } from '@core/strategies/custom-title/custom-title.strategy';
import pkg from '../../../../../package.json';

interface GuideNavItem {
  readonly label: string;
  readonly path: string;
  readonly badge: string;
  readonly group: 'Fundamentos' | 'Avançado';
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
  protected readonly telemetry = inject(RouterTelemetryService);
  protected readonly titleStrategy = inject(CustomTitleStrategy);

  protected readonly appVersion = pkg.version;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly mobileMenuOpen = signal(false);

  protected readonly inspectorOpen = computed(() =>
    this.telemetry.currentUrl().includes('(inspector:'),
  );

  protected readonly navItems: readonly GuideNavItem[] = [
    { label: 'Visão Geral', path: '/overview', badge: 'Router', group: 'Fundamentos' },
    { label: 'Navegação & Lazy', path: '/navigation', badge: 'API', group: 'Fundamentos' },
    { label: 'Parâmetros & Binding', path: '/params/1', badge: 'Signals', group: 'Fundamentos' },
    { label: 'Guards Funcionais', path: '/guards', badge: 'RBAC', group: 'Avançado' },
    { label: 'Resolvers & Title', path: '/resolvers/1', badge: 'Async', group: 'Avançado' },
    { label: 'Testar Rota 404', path: '/rota-inexistente', badge: '**', group: 'Avançado' },
  ];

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
