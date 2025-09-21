import {Page} from "../models/page.model";

export const MOCK_PAGES: Page[] = [
    {
        id: 'page-1',
        slug: "home",
        title: "Welcome to our Homepage",
        sections: [
            {
                component: 'PageHeaderComponent', // Use the PageHeaderComponent
                data: {
                    title: 'CMS',
                    subtitle: 'Just a subtitle.',
                    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070',
                    actionButton: {
                        text: 'Explore content',
                        link: '/content'
                    }
                }
            }
        ]
    }
];
