import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { vi } from 'vitest';
import { HasUnsavedChanges, unsavedChangesGuard } from './unsaved-changes.guard';

describe('unsavedChangesGuard', () => {
  it('should allow deactivation when pristine and block/notify when dirty', () => {
    const route = {} as unknown as ActivatedRouteSnapshot;
    const state = {} as unknown as RouterStateSnapshot;
    const notify = vi.fn();

    const cleanComponent: HasUnsavedChanges = {
      hasUnsavedChanges: () => false,
      notifyNavigationBlocked: notify,
    };
    expect(unsavedChangesGuard(cleanComponent, route, state, state)).toBe(true);
    expect(notify).not.toHaveBeenCalled();

    const dirtyComponent: HasUnsavedChanges = {
      hasUnsavedChanges: () => true,
      notifyNavigationBlocked: notify,
    };
    expect(unsavedChangesGuard(dirtyComponent, route, state, state)).toBe(false);
    expect(notify).toHaveBeenCalledTimes(1);
  });
});
