import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { OverviewModuleItem } from '@core/models/overview-module.model';
import { RssI18nTranslatePipe } from '@rssbr/i18n-translate';
import { CodeSnippet } from '@shared/components/code-snippet/code-snippet';

@Component({
  selector: 'app-overview',
  imports: [NgOptimizedImage, RouterLink, CodeSnippet, RssI18nTranslatePipe],
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Overview {
  private readonly router = inject(Router);

  protected readonly modules: readonly OverviewModuleItem[] = [
    {
      key: 'navigation',
      titleKey: 'overview.modules.navigation.title',
      badgeKey: 'overview.modules.navigation.badge',
      routeKey: 'overview.modules.navigation.route',
      descriptionKey: 'overview.modules.navigation.description',
    },
    {
      key: 'params',
      titleKey: 'overview.modules.params.title',
      badgeKey: 'overview.modules.params.badge',
      routeKey: 'overview.modules.params.route',
      descriptionKey: 'overview.modules.params.description',
    },
    {
      key: 'guards',
      titleKey: 'overview.modules.guards.title',
      badgeKey: 'overview.modules.guards.badge',
      routeKey: 'overview.modules.guards.route',
      descriptionKey: 'overview.modules.guards.description',
    },
    {
      key: 'resolvers',
      titleKey: 'overview.modules.resolvers.title',
      badgeKey: 'overview.modules.resolvers.badge',
      routeKey: 'overview.modules.resolvers.route',
      descriptionKey: 'overview.modules.resolvers.description',
    },
    {
      key: 'outlet',
      titleKey: 'overview.modules.outlet.title',
      badgeKey: 'overview.modules.outlet.badge',
      routeKey: 'overview.modules.outlet.route',
      descriptionKey: 'overview.modules.outlet.description',
    },
    {
      key: 'not-found',
      titleKey: 'overview.modules.notFound.title',
      badgeKey: 'overview.modules.notFound.badge',
      routeKey: 'overview.modules.notFound.route',
      descriptionKey: 'overview.modules.notFound.description',
    },
  ];

  protected async openTelemetryOutlet(): Promise<void> {
    await this.router.navigate([{ outlets: { inspector: 'telemetry' } }]);
  }
}
