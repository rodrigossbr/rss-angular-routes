import { inject, Injectable, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class CustomTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);

  public readonly activeTitle = signal('RSS Angular Routes');

  public override updateTitle(snapshot: RouterStateSnapshot): void {
    const routeTitle = this.buildTitle(snapshot);
    const formatted = routeTitle ? `${routeTitle} • RSS Angular Routes` : 'RSS Angular Routes';
    this.title.setTitle(formatted);
    this.activeTitle.set(formatted);
  }
}
