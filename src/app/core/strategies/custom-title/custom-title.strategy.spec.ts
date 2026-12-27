import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot } from '@angular/router';
import { vi } from 'vitest';
import { CustomTitleStrategy } from './custom-title.strategy';

describe('CustomTitleStrategy', () => {
  it('should format route titles with RSS suffix and handle missing title', () => {
    const strategy = TestBed.inject(CustomTitleStrategy);
    const title = TestBed.inject(Title);
    const snapshot = {} as unknown as RouterStateSnapshot;

    vi.spyOn(strategy, 'buildTitle').mockReturnValueOnce('Guards Funcionais');
    strategy.updateTitle(snapshot);
    expect(title.getTitle()).toBe('Guards Funcionais • RSS Angular Routes');
    expect(strategy.activeTitle()).toBe('Guards Funcionais • RSS Angular Routes');

    vi.spyOn(strategy, 'buildTitle').mockReturnValueOnce(undefined);
    strategy.updateTitle(snapshot);
    expect(title.getTitle()).toBe('RSS Angular Routes');
  });
});
