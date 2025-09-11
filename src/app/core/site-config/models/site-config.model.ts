import {SocialLink} from './social-link.model';

export interface SiteConfig {
  siteName: string;
  slogan?: string;
  logoUrl: string;
  copyrightText: string;
  socialLinks: SocialLink[];
  recaptchaSiteKey?: string;
}
