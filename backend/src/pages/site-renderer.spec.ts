import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { NotFoundException } from '@nestjs/common';

const dir = mkdtempSync(join(tmpdir(), 'bekzod-sahifa-'));
vi.doMock('../paths.js', () => ({
  siteDir: join(dir, 'dist'),
  siteRenderer: join(dir, 'entry-server.mjs'),
}));
const { SiteNotBuilt, SiteRenderer } = await import('./site-renderer.js');

const TEMPLATE = `<!doctype html>
<html lang="uz">
<head><!--seo--><title>Eski</title>
<!--/seo--></head>
<body><div id="root"></div></body>
</html>`;

function build() {
  mkdirSync(join(dir, 'dist'), { recursive: true });
  writeFileSync(join(dir, 'dist/index.html'), TEMPLATE);
  writeFileSync(
    join(dir, 'entry-server.mjs'),
    `export const pageNames = ({ fanlar }) => fanlar;
    export const render = ({ content, lang, origin, page }) => page === 'yoq' ? null : ({
      head: '<title>' + content.title + ' ' + lang + ' ' + origin + '</title>',
      body: '<div id="root">' + content.text + '</div>',
    });`,
  );
}

describe('SiteRenderer', () => {
  afterAll(() => rmSync(dir, { recursive: true }));

  it('sayt yig‘ilmagan bo‘lsa, nima qilishni aytadi, yig‘ilgach o‘zi tuzaladi', async () => {
    const renderer = new SiteRenderer();
    await expect(renderer.shell()).rejects.toThrow(SiteNotBuilt);
    await expect(renderer.shell()).rejects.toThrow('npm run build');
    build();
    expect(await renderer.shell()).toBe(TEMPLATE);
  });

  it('til, SEO teglari va matnni andozaga qo‘yadi', async () => {
    build();
    const html = await new SiteRenderer().render({
      content: { title: 'Bekzod', text: 'Salom' },
      lang: 'ru',
      origin: 'https://bekzod.uz',
    });
    expect(html).toContain('<html lang="ru">');
    expect(html).toContain(
      '<head><title>Bekzod ru https://bekzod.uz</title></head>',
    );
    expect(html).toContain('<div id="root">Salom</div>');
    expect(html).not.toContain('Eski');
  });

  it('fanlar ro‘yxatini saytning o‘zidan oladi, yo‘q fan 404 beradi', async () => {
    build();
    const renderer = new SiteRenderer();
    expect(await renderer.pages({ fanlar: ['css'] })).toEqual(['css']);
    const page = { content: {}, lang: 'uz', origin: '', page: 'yoq' };
    await expect(renderer.render(page)).rejects.toThrow(NotFoundException);
  });

  it('matndagi "$&" kabi belgilar o‘zgarmay chiqadi', async () => {
    build();
    const text = 'Narxi $& $1 $$ $`';
    const html = await new SiteRenderer().render({
      content: { title: text, text },
      lang: 'uz',
      origin: '',
    });
    expect(html).toContain(`<div id="root">${text}</div>`);
    expect(html).toContain(`<title>${text} uz </title>`);
  });
});
