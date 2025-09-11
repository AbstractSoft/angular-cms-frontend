import {SiteConfig} from '../models/site-config.model';

export const MOCK_SITE_CONFIG: SiteConfig = {
  "siteName": "Dynamic Angular CMS",
  "slogan": "Built with Angular & Bootstrap 5",
  "logoUrl": "/images/logo.png", // We can use a placeholder path for now
  "copyrightText": "© 2025 Dynamic Angular CMS. All Rights Reserved.",
  "socialLinks": [
    {"platform": "Twitter", "url": "https://twitter.com"},
    {"platform": "GitHub", "url": "https://github.com"}
  ],
  recaptchaSiteKey: '3hq3pnOQx7cvWu1bjhCoGoAv1CDAAAAr84GzcL6'
};
