import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { HasUnsavedChanges } from '@core/guards/unsaved-changes/unsaved-changes.guard';

@Component({
  selector: 'app-unsaved-editor',
  imports: [ReactiveFormsModule],
  templateUrl: './unsaved-editor.html',
  styleUrl: './unsaved-editor.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UnsavedEditor implements HasUnsavedChanges {
  protected readonly notesControl = new FormControl('Configuração inicial de rota', {
    nonNullable: true,
  });
  protected readonly blockedWarning = signal(false);
  protected readonly savedMessage = signal<string | null>(null);

  public hasUnsavedChanges(): boolean {
    return this.notesControl.dirty;
  }

  public notifyNavigationBlocked(): void {
    this.blockedWarning.set(true);
  }

  protected saveChanges(): void {
    this.notesControl.markAsPristine();
    this.blockedWarning.set(false);
    this.savedMessage.set('Alterações salvas! Agora o canDeactivate permite sair da rota.');
  }

  protected discardChanges(): void {
    this.notesControl.reset('Configuração inicial de rota');
    this.blockedWarning.set(false);
    this.savedMessage.set('Alterações descartadas! Navegação liberada.');
  }
}
