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
          `Trigger: ${event.navigationTrigger ?? 'imperative'}`,
        );
        return;
      }

      if (event instanceof GuardsCheckStart) {
        this.pushEvent(
          'GuardsCheckStart',
          event.urlAfterRedirects,
          'Executando canMatch / canActivate / canDeactivate',
        );
        return;
      }

      if (event instanceof GuardsCheckEnd) {
        this.pushEvent(
          'GuardsCheckEnd',
          event.urlAfterRedirects,
          event.shouldActivate ? 'Aprovado pelos guards' : 'Bloqueado por guard',
        );
        return;
      }

      if (event instanceof ResolveStart) {
        this.pushEvent(
          'ResolveStart',
          event.urlAfterRedirects,
          'Pré-carregando dados via ResolveFn',
        );
        return;
      }

      if (event instanceof ResolveEnd) {
        this.pushEvent('ResolveEnd', event.urlAfterRedirects, 'Dados resolvidos antes da ativação');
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
        this.pushEvent('NavigationEnd', event.urlAfterRedirects, `Concluída em ${duration}ms`);
        return;
      }

      if (event instanceof NavigationCancel) {
        this.isNavigating.set(false);
        this.pushEvent('NavigationCancel', event.url, event.reason || 'Navegação cancelada');
        return;
      }

      if (event instanceof NavigationError) {
        this.isNavigating.set(false);
        this.pushEvent('NavigationError', event.url, 'Erro durante a navegação');
      }
    });
  }

  public clearLog(): void {
    this.eventsLog.set([]);
  }

  private pushEvent(type: string, url: string, detail: string): void {
    const entry: RouterEventEntry = {
      id: this.nextId++,
      type,
      url,
      detail,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour12: false }),
    };
    this.eventsLog.update((list) => [entry, ...list].slice(0, MAX_LOG_ENTRIES));
  }
}
