import { Injectable } from '@angular/core';
import { Translation, TranslocoLoader } from '@jsverse/transloco';

/**
 * Loads translations as lazy chunks instead of over HTTP, so they work the same
 * way in the browser, during SSR and during prerender.
 */
@Injectable({ providedIn: 'root' })
export class TranslationLoader implements TranslocoLoader {
  async getTranslation(language: string): Promise<Translation> {
    const file =
      language === 'en'
        ? await import('../../../../public/i18n/en.json')
        : await import('../../../../public/i18n/vi.json');
    return file.default;
  }
}
