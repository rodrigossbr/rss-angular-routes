import { effect, inject, Injectable, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { RssI18nKey, RssI18nTranslateService } from '@rssbr/i18n-translate';

@Injectable({
  providedIn: 'root',
})
export class CustomTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly i18n = inject(RssI18nTranslateService);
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
    const translated = routeTitle ? this.translateRouteTitle(routeTitle) : undefined;
    const formatted = translated ? `${translated} • RSS Angular Routes` : 'RSS Angular Routes';
    this.title.setTitle(formatted);
    this.activeTitle.set(formatted);
  }

  private translateRouteTitle(rawTitle: string): string {
    const key = rawTitle as RssI18nKey;
    return this.i18n.hasKey(key) ? this.i18n.t(key) : rawTitle;
  }
}
