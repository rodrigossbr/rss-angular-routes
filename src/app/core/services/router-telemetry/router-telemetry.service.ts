import { inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  GuardsCheckEnd,
  GuardsCheckStart,
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  ResolveEnd,
  ResolveStart,
  Router,
} from '@angular/router';
import { RssI18nTranslateService } from '@rssbr/i18n-translate';

export interface RouterEventEntry {
  readonly id: number;
  readonly type: string;
  readonly url: string;
  readonly detail: string;
  readonly timestamp: string;
}

const MAX_LOG_ENTRIES = 16;

@Injectable({
  providedIn: 'root',
})
export class RouterTelemetryService {
  private readonly router = inject(Router);
  private readonly i18n = inject(RssI18nTranslateService);
  private nextId = 1;
  private navStartedAt = 0;

  public readonly isNavigating = signal(false);
  public readonly currentUrl = signal(this.router.url || '/');
  public readonly lastDurationMs = signal<number | null>(null);
  public readonly eventsLog = signal<readonly RouterEventEntry[]>([]);

  public constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.isNavigating.set(true);
        this.navStartedAt = performance.now();
        this.pushEvent(
          'NavigationStart',
          event.url,
          this.i18n.t('telemetry.trigger', { trigger: event.navigationTrigger ?? 'imperative' }),
        );
        return;
      }

      if (event instanceof GuardsCheckStart) {
        this.pushEvent(
          'GuardsCheckStart',
          event.urlAfterRedirects,
          this.i18n.t('telemetry.guardsStart'),
        );
        return;
      }

      if (event instanceof GuardsCheckEnd) {
        this.pushEvent(
          'GuardsCheckEnd',
          event.urlAfterRedirects,
          this.i18n.t(
            event.shouldActivate ? 'telemetry.guardsApproved' : 'telemetry.guardsBlocked',
          ),
        );
        return;
      }

      if (event instanceof ResolveStart) {
        this.pushEvent(
          'ResolveStart',
          event.urlAfterRedirects,
          this.i18n.t('telemetry.resolveStart'),
        );
        return;
      }

      if (event instanceof ResolveEnd) {
        this.pushEvent('ResolveEnd', event.urlAfterRedirects, this.i18n.t('telemetry.resolveEnd'));
        return;
      }

      if (event instanceof NavigationEnd) {
        this.isNavigating.set(false);
        this.currentUrl.set(event.urlAfterRedirects);
        const duration =
          this.navStartedAt > 0
            ? Math.max(1, Math.round(performance.now() - this.navStartedAt))
            : 0;
        this.lastDurationMs.set(duration);
        this.pushEvent(
          'NavigationEnd',
          event.urlAfterRedirects,
          this.i18n.t('telemetry.navEnd', { duration }),
        );
        return;
      }

      if (event instanceof NavigationCancel) {
        this.isNavigating.set(false);
        this.pushEvent(
          'NavigationCancel',
          event.url,
          event.reason || this.i18n.t('telemetry.navCancelled'),
        );
        return;
      }

      if (event instanceof NavigationError) {
        this.isNavigating.set(false);
        this.pushEvent('NavigationError', event.url, this.i18n.t('telemetry.navError'));
      }
    });
  }

  public clearLog(): void {
    this.eventsLog.set([]);
  }

  private pushEvent(type: string, url: string, detail: string): void {
    const locale = this.i18n.lang() === 'pt' ? 'pt-BR' : 'en-US';
    const entry: RouterEventEntry = {
      id: this.nextId++,
      type,
      url,
      detail,
      timestamp: new Date().toLocaleTimeString(locale, { hour12: false }),
    };
    this.eventsLog.update((list) => [entry, ...list].slice(0, MAX_LOG_ENTRIES));
  }
}
