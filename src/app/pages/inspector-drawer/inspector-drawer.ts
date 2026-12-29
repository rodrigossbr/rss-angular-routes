import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { I18nService } from '@core/services/i18n/i18n.service';
import { RouterTelemetryService } from '@core/services/router-telemetry/router-telemetry.service';
import { CustomTitleStrategy } from '@core/strategies/custom-title/custom-title.strategy';

@Component({
  selector: 'app-inspector-drawer',
  templateUrl: './inspector-drawer.html',
  styleUrl: './inspector-drawer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InspectorDrawer {
  private readonly router = inject(Router);
  protected readonly telemetry = inject(RouterTelemetryService);
  protected readonly titleStrategy = inject(CustomTitleStrategy);
  protected readonly i18n = inject(I18nService);

  protected async close(): Promise<void> {
    await this.router.navigate([{ outlets: { inspector: null } }]);
  }
}
