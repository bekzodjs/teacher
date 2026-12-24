import type { Request } from 'express';
import { ContentService } from '../content/content.service.js';
import { SiteRenderer } from './site-renderer.js';
export declare const PAGE_ROUTES: string[];
export declare class PagesController {
    private readonly content;
    private readonly renderer;
    constructor(content: ContentService, renderer: SiteRenderer);
    uzbek(request: Request): Promise<string>;
    russian(request: Request): Promise<string>;
    english(request: Request): Promise<string>;
    uzbekSubject(name: string, request: Request): Promise<string>;
    uzbekMethod(name: string, request: Request): Promise<string>;
    russianSubject(name: string, request: Request): Promise<string>;
    russianMethod(name: string, request: Request): Promise<string>;
    englishSubject(name: string, request: Request): Promise<string>;
    englishMethod(name: string, request: Request): Promise<string>;
    admin(): Promise<string>;
    robots(request: Request): Promise<string>;
    sitemap(request: Request): Promise<string>;
    private page;
    private origin;
}
