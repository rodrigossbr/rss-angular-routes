import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { RssI18nTranslatePipe } from '@rssbr/i18n-translate';

@Component({
  selector: 'app-code-snippet',
  imports: [RssI18nTranslatePipe],
  templateUrl: './code-snippet.html',
  styleUrl: './code-snippet.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeSnippet {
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
