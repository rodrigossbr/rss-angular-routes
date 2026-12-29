import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { I18nService } from '@core/services/i18n/i18n.service';
import { CodeSnippet } from '@shared/components/code-snippet/code-snippet';

@Component({
  selector: 'app-navigation-guide',
  imports: [JsonPipe, RouterLink, RouterLinkActive, CodeSnippet],
  templateUrl: './navigation-guide.html',
  styleUrl: './navigation-guide.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationGuide {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly i18n = inject(I18nService);

  protected readonly currentQueryParams = toSignal(this.route.queryParams, { initialValue: {} });
  protected readonly currentFragment = toSignal(this.route.fragment, { initialValue: null });

  protected async mergeFilter(sort: 'price' | 'name'): Promise<void> {
    await this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { sort, page: 1 },
      queryParamsHandling: 'merge',
    });
  }

  protected async toggleTag(tag: string): Promise<void> {
    await this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tag },
      queryParamsHandling: 'merge',
      fragment: 'lab-result',
    });
  }

  protected async replaceClearParams(): Promise<void> {
    await this.router.navigate(['/navigation'], {
      replaceUrl: true,
    });
  }

  protected async navigateToProduct(id: string): Promise<void> {
    await this.router.navigate(['/params', id], {
      queryParams: { currency: 'BRL', highlight: true },
    });
  }
}
