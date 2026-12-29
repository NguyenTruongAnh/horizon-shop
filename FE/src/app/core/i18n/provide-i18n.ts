import {
  DOCUMENT,
  EnvironmentProviders,
  effect,
  inject,
  isDevMode,
  makeEnvironmentProviders,
  provideAppInitializer,
} from '@angular/core';
import { TranslocoService, provideTransloco } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';

import { DEFAULT_LANGUAGE, LANGUAGES } from '../preferences/language.model';
import { PreferencesService } from '../preferences/preferences.service';
import { TranslationLoader } from './translation.loader';

export function provideI18n(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideTransloco({
      config: {
        availableLangs: [...LANGUAGES],
        defaultLang: DEFAULT_LANGUAGE,
        fallbackLang: DEFAULT_LANGUAGE,
        missingHandler: { useFallbackTranslation: true },
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
      },
      loader: TranslationLoader,
    }),
    provideAppInitializer(initializeLanguage),
  ]);
}

/** Loads the default language before the first render, then follows the user's choice. */
async function initializeLanguage(): Promise<void> {
  const transloco = inject(TranslocoService);
  const preferences = inject(PreferencesService);
  const root = inject(DOCUMENT).documentElement;

  effect(() => {
    const language = preferences.language();
    transloco.setActiveLang(language);
    root.lang = language;
  });

  await firstValueFrom(transloco.load(DEFAULT_LANGUAGE));
}
