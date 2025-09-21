import {Component, inject, OnInit, Type} from '@angular/core';
import {CommonModule} from "@angular/common";
import {ActivatedRoute} from "@angular/router";
import {Page} from "../../page/models/page.model";
import {Observable, switchMap} from "rxjs";
import {CONTENT_BLOCK_COMPONENTS} from "../content-block.token";
import {PageService} from "../../page/services/page.service";

@Component({
    selector: 'app-content-renderer',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './content-renderer.component.html',
    styleUrl: './content-renderer.component.scss'
})
export class ContentRendererComponent implements OnInit { // Correct class name
    private route = inject(ActivatedRoute);
    private pageService = inject(PageService);

    // 1. Inject the array of all registered components.
    private blockComponents = inject(CONTENT_BLOCK_COMPONENTS);

    // This map will hold our dynamically built registry.
    public componentMap: Map<string, Type<any>> = new Map();
    public page$!: Observable<Page | undefined>;

    constructor() {
        // 2. Build the map dynamically.
        for (const component of this.blockComponents) {
            this.componentMap.set(component.name, component);
        }
    }

    ngOnInit(): void {
        // 3. Fetch the page data.
        this.page$ = this.route.paramMap.pipe(
            switchMap(params => {
                const slug = params.get('slug') || this.route.snapshot.data['slug'] || 'home';
                return this.pageService.getPageBySlug(slug);
            })
        );
    }
}