import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { RouterTelemetryService } from '@core/services/router-telemetry/router-telemetry.service';
import { CustomTitleStrategy } from '@core/strategies/custom-title/custom-title.strategy';
import { RssI18nTranslatePipe } from '@rssbr/i18n-translate';

@Component({
  selector: 'app-inspector-drawer',
  imports: [RssI18nTranslatePipe],
  templateUrl: './inspector-drawer.html',
  styleUrl: './inspector-drawer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InspectorDrawer {
  private readonly router = inject(Router);
  protected readonly telemetry = inject(RouterTelemetryService);
  protected readonly titleStrategy = inject(CustomTitleStrategy);

  protected async close(): Promise<void> {
    await this.router.navigate([{ outlets: { inspector: null } }]);
  }
}
