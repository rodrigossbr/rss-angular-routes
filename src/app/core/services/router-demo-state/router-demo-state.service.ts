import { Injectable } from '@angular/core';
import { StateStoreService } from '@rssbr/state-store';

export type DemoRole = 'viewer' | 'editor' | 'admin';

export interface RouterDemoState {
  isAuthenticated: boolean;
  role: DemoRole;
  betaFeatureEnabled: boolean;
  resolverDelayMs: number;
  lastGuardMessage: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class RouterDemoStateService extends StateStoreService<RouterDemoState> {
  public readonly isAuthenticated = this.select((state) => state.isAuthenticated);
  public readonly role = this.select((state) => state.role);
  public readonly betaFeatureEnabled = this.select((state) => state.betaFeatureEnabled);
  public readonly resolverDelayMs = this.select((state) => state.resolverDelayMs);
  public readonly lastGuardMessage = this.select((state) => state.lastGuardMessage);

  public constructor() {
    super('rss-angular-routes', 'sandbox-state', {
      storage: 'local',
      ttlMs: null,
      syncTabs: true,
    });
  }

  public override initialState(): RouterDemoState {
    return {
      isAuthenticated: true,
      role: 'viewer',
      betaFeatureEnabled: false,
      resolverDelayMs: 350,
      lastGuardMessage: null,
    };
  }

  public toggleAuthenticated(): void {
    this.update((current) => ({
      ...current,
      isAuthenticated: !current.isAuthenticated,
      lastGuardMessage: null,
    }));
  }

  public setRole(role: DemoRole): void {
    this.updatePartialState({ role, lastGuardMessage: null });
  }

  public toggleBetaFeature(): void {
    this.update((current) => ({
      ...current,
      betaFeatureEnabled: !current.betaFeatureEnabled,
      lastGuardMessage: null,
    }));
  }

  public setResolverDelay(delayMs: number): void {
    this.updatePartialState({ resolverDelayMs: delayMs });
  }

  public setGuardMessage(message: string | null): void {
    this.updatePartialState({ lastGuardMessage: message });
  }
}
