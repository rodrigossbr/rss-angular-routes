import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { HasUnsavedChanges } from '@core/guards/unsaved-changes/unsaved-changes.guard';
import { RssI18nTranslatePipe, RssI18nTranslateService } from '@rssbr/i18n-translate';

@Component({
  selector: 'app-unsaved-editor',
  imports: [ReactiveFormsModule, RssI18nTranslatePipe],
  templateUrl: './unsaved-editor.html',
  styleUrl: './unsaved-editor.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UnsavedEditor implements HasUnsavedChanges {
  private readonly i18n = inject(RssI18nTranslateService);
  protected readonly notesControl = new FormControl(this.i18n.t('guards.editorInitialValue'), {
    nonNullable: true,
  });
  protected readonly blockedWarning = signal(false);
  protected readonly savedMessage = signal<'saved' | 'discarded' | null>(null);

  public hasUnsavedChanges(): boolean {
    return this.notesControl.dirty;
  }

  public notifyNavigationBlocked(): void {
    this.blockedWarning.set(true);
  }

  protected saveChanges(): void {
    this.notesControl.markAsPristine();
    this.blockedWarning.set(false);
    this.savedMessage.set('saved');
  }

  protected discardChanges(): void {
    this.notesControl.reset(this.i18n.t('guards.editorInitialValue'));
    this.blockedWarning.set(false);
    this.savedMessage.set('discarded');
  }
}
