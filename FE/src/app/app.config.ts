import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import {
  TitleStrategy,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';
import { MOCK_PROVIDERS } from './core/api/mock.providers';
import { provideI18n } from './core/i18n/provide-i18n';
import { disableSamePageTransition } from './core/routing/page-transition';
import { PageMetaStrategy } from './core/seo/page-meta.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: disableSamePageTransition,
      }),
    ),
    provideClientHydration(),
    provideHttpClient(),
    MOCK_PROVIDERS,
    provideI18n(),
    { provide: TitleStrategy, useExisting: PageMetaStrategy },
  ],
};
