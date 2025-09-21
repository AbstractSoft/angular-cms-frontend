import {PageSection} from "./page-section.model";

export interface Page {
    id: string;
    slug: string;
    title: string;
    summary?: string;
    imageUrl?: string;

    // This is the array of blocks that make up the page's content.
    sections: PageSection[];

    // ... other properties
}