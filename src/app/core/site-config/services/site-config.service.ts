import {Injectable} from '@angular/core';
import {Observable, of, tap} from 'rxjs';
import {SiteConfig} from "../models/site-config.model";
import {MOCK_SITE_CONFIG} from '../mock-data/site-config';

@Injectable({
  providedIn: 'root'
})
export class SiteConfigService {
  private _siteConfig: SiteConfig | null = null;

  /**
   * This method is called ONLY at application startup.
   * It loads the config and stores it in a private property.
   */
  public loadInitialConfig(): Observable<SiteConfig> {
    return of(MOCK_SITE_CONFIG).pipe(
      tap(config => {
        // We load the data and store it in our private property.
        this._siteConfig = config;
        console.log('Site Config Loaded at Startup:', this._siteConfig);
      })
    );
  }

  /**
   * This is a synchronous getter. After initialization, any component
   * can access the pre-loaded config instantly.
   */
  public get config(): SiteConfig {
    if (!this._siteConfig) {
      throw new Error('Site config has not been loaded!');
    }
    return this._siteConfig;
  }
}
