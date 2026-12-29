import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { I18nService } from '@core/services/i18n/i18n.service';

@Component({
  selector: 'app-code-snippet',
  templateUrl: './code-snippet.html',
  styleUrl: './code-snippet.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeSnippet {
  protected readonly i18n = inject(I18nService);
  public readonly title = input.required<string>();
  public readonly code = input.required<string>();
  public readonly language = input('typescript');
  public readonly copied = signal(false);

  public async copyCode(): Promise<void> {
    const clipboard =
      typeof navigator !== 'undefined' ? (navigator as Partial<Navigator>).clipboard : undefined;
    if (!clipboard) {
      return;
    }

    try {
      await clipboard.writeText(this.code());
      this.copied.set(true);
      setTimeout(() => {
        this.copied.set(false);
      }, 1800);
    } catch {
      this.copied.set(false);
    }
  }
}
