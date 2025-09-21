import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable, of} from "rxjs";
import {Page} from "../models/page.model";
import {MOCK_PAGES} from "../mock-data/pages";

@Injectable({
    providedIn: 'root'
})
export class PageService {
    private pagesSubject = new BehaviorSubject<Page[]>(MOCK_PAGES);

    /**
     * Fetches a single page by its slug. This is the definitive fix.
     * @param slug The slug of the page to fetch (e.g., 'home', 'about').
     */
    public getPageBySlug(slug: string): Observable<Page | undefined> {
        const pages = this.pagesSubject.getValue();

        // This is a direct, simple lookup.
        // It finds the page whose SLUG property is an exact match.
        // The complex path-building was incorrect and has been removed.
        const item = pages.find(p => p.slug === slug);

        return of(item);
    }
}
