import { effect, inject, Injectable, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { I18nService } from '@core/services/i18n/i18n.service';

@Injectable({
  providedIn: 'root',
})
export class CustomTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly i18n = inject(I18nService);
  private readonly rawRouteTitle = signal<string | undefined>(undefined);

  public readonly activeTitle = signal('RSS Angular Routes');

  public constructor() {
    super();
    effect(() => {
      this.i18n.lang();
      this.applyTitle(this.rawRouteTitle());
    });
  }

  public override updateTitle(snapshot: RouterStateSnapshot): void {
    const routeTitle = this.buildTitle(snapshot);
    this.rawRouteTitle.set(routeTitle);
    this.applyTitle(routeTitle);
  }

  private applyTitle(routeTitle: string | undefined): void {
    const translated = routeTitle ? this.i18n.translateRouteTitle(routeTitle) : undefined;
    const formatted = translated ? `${translated} • RSS Angular Routes` : 'RSS Angular Routes';
    this.title.setTitle(formatted);
    this.activeTitle.set(formatted);
  }
}
