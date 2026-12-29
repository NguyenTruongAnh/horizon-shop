import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { PreferencesService } from './preferences.service';

describe('PreferencesService', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  it('uses Vietnamese by default and until restore is called', () => {
    localStorage.setItem('horizon.language', 'en');
    const preferences = TestBed.inject(PreferencesService);

    expect(preferences.language()).toBe('vi');
    preferences.restore();
    expect(preferences.language()).toBe('en');
  });

  it('ignores an invalid saved language', () => {
    localStorage.setItem('horizon.language', 'fr');
    const preferences = TestBed.inject(PreferencesService);

    preferences.restore();

    expect(preferences.language()).toBe('vi');
  });

  it('saves the chosen language', () => {
    TestBed.inject(PreferencesService).setLanguage('en');

    expect(localStorage.getItem('horizon.language')).toBe('en');
  });

  it('still applies the language when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    const preferences = TestBed.inject(PreferencesService);

    preferences.setLanguage('en');

    expect(preferences.language()).toBe('en');
  });

  it('never reads storage on the server', () => {
    const getItem = vi.spyOn(Storage.prototype, 'getItem');
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });

    TestBed.inject(PreferencesService).restore();

    expect(getItem).not.toHaveBeenCalled();
  });
});
