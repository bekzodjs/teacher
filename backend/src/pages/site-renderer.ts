import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { Injectable, NotFoundException } from '@nestjs/common';
import { siteDir, siteRenderer } from '../paths.js';

type Page = {
  content: unknown;
  lang: string;
  origin: string;
  /** "fan/react-js" yoki "metod/klaster". Bosh sahifada yo'q. */
  page?: string;
};
/** frontend/src/entry-server.tsx */
type EntryServer = {
  render: (page: Page) => { head: string; body: string } | null;
  pageNames: (content: unknown) => string[];
};

/** `npm run build` hali ishga tushirilmagan. */
export class SiteNotBuilt extends NotFoundException {}

/** React saytini serverda tayyor HTML qiladi: qidiruv tizimi matnni JavaScriptsiz o'qiydi. */
@Injectable()
export class SiteRenderer {
  private build: Promise<{ template: string; entry: EntryServer }> | undefined;

  /** Bo'sh sahifa. Admin panel shunda brauzerning o'zida chiziladi. */
  async shell(): Promise<string> {
    return (await this.load()).template;
  }

  /** Bosh sahifadan boshqa hamma sahifaning manzili. */
  async pages(content: unknown): Promise<string[]> {
    return (await this.load()).entry.pageNames(content);
  }

  async render(page: Page): Promise<string> {
    const { template, entry } = await this.load();
    const parts = entry.render(page);
    if (!parts) throw new NotFoundException();
    const { head, body } = parts;
    // Funksiya bilan almashtiramiz: matndagi "$&" kabi belgilar maxsus ma'no olmaydi.
    return template
      .replace('<html lang="uz">', () => `<html lang="${page.lang}">`)
      .replace(/<!--seo-->.*<!--\/seo-->/s, () => head)
      .replace('<div id="root"></div>', () => body);
  }

  private load() {
    this.build ??= this.read().catch(() => {
      this.build = undefined;
      throw new SiteNotBuilt(
        'Sayt hali yig‘ilmagan: "npm run build" ni ishga tushiring',
      );
    });
    return this.build;
  }

  private async read() {
    const template = await readFile(join(siteDir, 'index.html'), 'utf8');
    const entry = (await import(
      pathToFileURL(siteRenderer).href
    )) as EntryServer;
    return { template, entry };
  }
}
