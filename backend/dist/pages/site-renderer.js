var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { Injectable, NotFoundException } from '@nestjs/common';
import { siteDir, siteRenderer } from '../paths.js';
export class SiteNotBuilt extends NotFoundException {
}
let SiteRenderer = class SiteRenderer {
    build;
    async shell() {
        return (await this.load()).template;
    }
    async pages(content) {
        return (await this.load()).entry.pageNames(content);
    }
    async render(page) {
        const { template, entry } = await this.load();
        const parts = entry.render(page);
        if (!parts)
            throw new NotFoundException();
        const { head, body } = parts;
        return template
            .replace('<html lang="uz">', () => `<html lang="${page.lang}">`)
            .replace(/<!--seo-->.*<!--\/seo-->/s, () => head)
            .replace('<div id="root"></div>', () => body);
    }
    load() {
        this.build ??= this.read().catch(() => {
            this.build = undefined;
            throw new SiteNotBuilt('Sayt hali yig‘ilmagan: "npm run build" ni ishga tushiring');
        });
        return this.build;
    }
    async read() {
        const template = await readFile(join(siteDir, 'index.html'), 'utf8');
        const entry = (await import(pathToFileURL(siteRenderer).href));
        return { template, entry };
    }
};
SiteRenderer = __decorate([
    Injectable()
], SiteRenderer);
export { SiteRenderer };
//# sourceMappingURL=site-renderer.js.map