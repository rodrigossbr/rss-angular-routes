import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { I18nService } from '@core/services/i18n/i18n.service';
import { CodeSnippet } from '@shared/components/code-snippet/code-snippet';

@Component({
  selector: 'app-overview',
  imports: [NgOptimizedImage, RouterLink, CodeSnippet],
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Overview {
  private readonly router = inject(Router);
  protected readonly i18n = inject(I18nService);

  protected async openTelemetryOutlet(): Promise<void> {
    await this.router.navigate([{ outlets: { inspector: 'telemetry' } }]);
  }
}
