import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';

import { DEFAULT_LANGUAGE, Language, isLanguage } from './language.model';

const LANGUAGE_KEY = 'horizon.language';

/** The only code that touches localStorage. */
@Injectable({ providedIn: 'root' })
export class PreferencesService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly currentLanguage = signal<Language>(DEFAULT_LANGUAGE);

  readonly language = this.currentLanguage.asReadonly();

  /**
   * Applies saved values. Call it after hydration: the server always renders the
   * defaults, and the first client render must match.
   */
  restore(): void {
    const savedLanguage = this.read(LANGUAGE_KEY);
    if (isLanguage(savedLanguage)) {
      this.currentLanguage.set(savedLanguage);
    }
  }

  setLanguage(language: Language): void {
    this.currentLanguage.set(language);
    this.write(LANGUAGE_KEY, language);
  }

  private read(key: string): string | null {
    if (!this.isBrowser) {
      return null;
    }
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private write(key: string, value: string): void {
    if (!this.isBrowser) {
      return;
    }
    try {
      localStorage.setItem(key, value);
    } catch {
      // Storage can be blocked or full; the choice still applies to this visit.
    }
  }
}
