import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection
} from '@angular/core';
import {provideRouter} from '@angular/router';

import {routes} from './app.routes';
import {provideClientHydration, withEventReplay} from '@angular/platform-browser';
import {SiteConfigService} from './core/site-config/services/site-config.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({eventCoalescing: true}),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideAppInitializer(() => {
      // We use `inject()` to get an instance of our service...
      const siteConfigService = inject(SiteConfigService);
      // ...and return the Observable from our loading method.
      // Angular's bootstrap process will wait for it to complete.
      return siteConfigService.loadInitialConfig();
    })
  ]
};
