import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  DemoRole,
  RouterDemoStateService,
} from '@core/services/router-demo-state/router-demo-state.service';
import { RssI18nTranslatePipe } from '@rssbr/i18n-translate';
import { CodeSnippet } from '@shared/components/code-snippet/code-snippet';

@Component({
  selector: 'app-guards-guide',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, CodeSnippet, RssI18nTranslatePipe],
  templateUrl: './guards-guide.html',
  styleUrl: './guards-guide.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuardsGuide {
  protected readonly demoState = inject(RouterDemoStateService);
  private readonly router = inject(Router);

  protected readonly roles: readonly DemoRole[] = ['viewer', 'editor', 'admin'];

  protected async reloadFeatureRoute(): Promise<void> {
    await this.router.navigateByUrl('/guards', { skipLocationChange: true });
    await this.router.navigate(['/guards/feature']);
  }
}
