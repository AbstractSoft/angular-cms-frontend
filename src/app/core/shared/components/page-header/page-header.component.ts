import { Component, Input, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {BreadcrumbComponent} from "../breadcrumb/breadcrumb.component";


// The ViewModel that defines the "contract" for this component's data
export interface PageHeaderData {
    title: string;
    imageUrl?: string;
    subtitle?: string;
    actionButton?: { text: string; link: string; };
}

@Component({
    selector: 'app-page-header',
    standalone: true,
    imports: [CommonModule, RouterLink, BreadcrumbComponent],
    templateUrl: './page-header.component.html',
    styleUrls: ['./page-header.component.scss']
})
export class PageHeaderComponent {
    @Input() data: PageHeaderData | null = null;

    // This HostBinding passes the imageUrl to the CSS as a variable.
    // This is a clean, modern way to handle dynamic styles.
    @HostBinding('style.--bg-image')
    get backgroundImage(): string {
        return this.data?.imageUrl ? `url(${this.data.imageUrl})` : 'none';
    }

    // This HostBinding applies the '.with-image' class if an image is provided.
    @HostBinding('class.with-image')
    get hasImage(): boolean {
        return !!this.data?.imageUrl;
    }

    // This HostBinding applies the '.no-image' class if no image is provided.
    @HostBinding('class.no-image')
    get hasNoImage(): boolean {
        return !this.data?.imageUrl;
    }

    // This HostBinding applies the '.is-hero' class if the data suggests
    // it should be a larger, hero-style banner.
    @HostBinding('class.is-hero')
    get isHero(): boolean {
        return !!(this.data?.subtitle || this.data?.actionButton);
    }
}