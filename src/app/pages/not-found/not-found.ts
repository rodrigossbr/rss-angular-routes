import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { I18nService } from '@core/services/i18n/i18n.service';
import { CodeSnippet } from '@shared/components/code-snippet/code-snippet';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, CodeSnippet],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  protected readonly attemptedUrl = inject(Router).url;
  protected readonly i18n = inject(I18nService);
}
