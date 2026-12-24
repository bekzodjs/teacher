import { NotFoundException } from '@nestjs/common';
type Page = {
    content: unknown;
    lang: string;
    origin: string;
    page?: string;
};
export declare class SiteNotBuilt extends NotFoundException {
}
export declare class SiteRenderer {
    private build;
    shell(): Promise<string>;
    pages(content: unknown): Promise<string[]>;
    render(page: Page): Promise<string>;
    private load;
    private read;
}
export {};
