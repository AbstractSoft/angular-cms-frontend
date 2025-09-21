import {ApplicationConfig, inject, provideAppInitializer, provideZoneChangeDetection} from '@angular/core';
import {provideRouter} from '@angular/router';
import {routes} from './app.routes';
import {provideClientHydration} from '@angular/platform-browser';
import {provideHttpClient} from '@angular/common/http';
import {SiteConfigService} from './core/site-config/services/site-config.service';
import {CONTENT_BLOCK_COMPONENTS} from "./core/rendering/content-block.token";
import {PageHeaderComponent} from "./core/shared/components/page-header/page-header.component";

export const appConfig: ApplicationConfig = {
  providers: [
    // --- Standard Angular Providers (Restored) ---
    provideZoneChangeDetection({eventCoalescing: true}),
    provideRouter(routes),
    provideClientHydration(),
    provideHttpClient(),
    provideAppInitializer(() => {
      const siteConfigService = inject(SiteConfigService);
      return siteConfigService.loadInitialConfig();
    }),
    {provide: CONTENT_BLOCK_COMPONENTS, useValue: PageHeaderComponent, multi: true},
  ]
};
