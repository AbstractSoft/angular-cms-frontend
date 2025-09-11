import {Component, inject, OnInit} from '@angular/core';
import {SiteConfig} from '../../site-config/models/site-config.model';
import {SiteConfigService} from '../../site-config/services/site-config.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  private configService = inject(SiteConfigService);
  public siteConfig!: SiteConfig;

  ngOnInit(): void {
    this.siteConfig = this.configService.config;
  }
}
