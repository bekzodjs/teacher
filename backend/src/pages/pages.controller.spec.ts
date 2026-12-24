import type { Request } from 'express';
import type { ContentService } from '../content/content.service.js';
import { PAGE_ROUTES, PagesController } from './pages.controller.js';
import type { SiteRenderer } from './site-renderer.js';

const request = {
  protocol: 'http',
  get: (name: string) => (name === 'host' ? 'localhost:3000' : undefined),
} as unknown as Request;

function controllerWith(siteUrl: string) {
  const content = { seo: { siteUrl } };
  const renderer = {
    render: vi.fn().mockResolvedValue('<html>'),
    pages: vi.fn().mockResolvedValue(['metod/klaster', 'fan/физика']),
    shell: vi.fn().mockResolvedValue('<bo‘sh>'),
  };
  const service = {
    findAll: () => Promise.resolve(content),
    lastChange: () => Promise.resolve(new Date('2026-12-23T09:00:00Z')),
  };
  const controller = new PagesController(
    service as unknown as ContentService,
    renderer as unknown as SiteRenderer,
  );
  return { controller, renderer, content };
}

describe('PagesController', () => {
  it.each([
    ['uzbek', 'uz'],
    ['russian', 'ru'],
    ['english', 'en'],
  ] as const)('%s sahifa %s tilida chiziladi', async (method, lang) => {
    const { controller, renderer, content } = controllerWith('');
    expect(await controller[method](request)).toBe('<html>');
    expect(renderer.render).toHaveBeenCalledWith({
      content,
      lang,
      origin: 'http://localhost:3000',
      page: undefined,
    });
  });

  it.each([
    ['uzbekSubject', 'uz', 'fan/react-js'],
    ['russianSubject', 'ru', 'fan/react-js'],
    ['englishSubject', 'en', 'fan/react-js'],
    ['uzbekMethod', 'uz', 'metod/react-js'],
    ['russianMethod', 'ru', 'metod/react-js'],
    ['englishMethod', 'en', 'metod/react-js'],
  ] as const)('%s: %s tilida %s chiziladi', async (method, lang, page) => {
    const { controller, renderer } = controllerWith('');
    expect(await controller[method]('react-js', request)).toBe('<html>');
    expect(renderer.render).toHaveBeenCalledWith(
      expect.objectContaining({ lang, page }),
    );
  });

  it('admin uchun bo‘sh sahifa beriladi', async () => {
    const { controller, renderer } = controllerWith('');
    expect(await controller.admin()).toBe('<bo‘sh>');
    expect(renderer.render).not.toHaveBeenCalled();
  });

  it.each([
    ['https://bekzod.uz', 'https://bekzod.uz'],
    ['https://bekzod.uz/ru/?a=1', 'https://bekzod.uz'],
    ['', 'http://localhost:3000'],
    ['noto‘g‘ri manzil', 'http://localhost:3000'],
  ])('sayt manzili "%s" bo‘lsa, havolalar "%s" bilan', async (site, origin) => {
    const robots = await controllerWith(site).controller.robots(request);
    expect(robots).toContain(`Sitemap: ${origin}/sitemap.xml\n`);
  });

  it('robots.txt API ni yopadi', async () => {
    const robots = await controllerWith('').controller.robots(request);
    expect(robots.split('\n').slice(0, 2)).toEqual([
      'User-agent: *',
      'Disallow: /api/',
    ]);
  });

  it('sitemap.xml da uchala til, sana va o‘zaro havolalar bor', async () => {
    const { controller } = controllerWith('https://bekzod.uz');
    const xml = await controller.sitemap(request);
    const places = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
      ([, url]) => url,
    );
    expect(places).toEqual([
      'https://bekzod.uz/',
      'https://bekzod.uz/ru',
      'https://bekzod.uz/en',
      'https://bekzod.uz/metod/klaster',
      'https://bekzod.uz/ru/metod/klaster',
      'https://bekzod.uz/en/metod/klaster',
      ...['', '/ru', '/en'].map(
        (lang) =>
          `https://bekzod.uz${lang}/fan/%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B0`,
      ),
    ]);
    expect(
      xml.match(/<lastmod>2026-12-23T09:00:00.000Z<\/lastmod>/g),
    ).toHaveLength(9);
    expect(xml.match(/hreflang="(uz|ru|en)"/g)).toHaveLength(27);
  });

  it('PAGE_ROUTES controllerdagi hamma manzilni o‘z ichiga oladi', () => {
    const { constructor: _, ...methods } = Object.getOwnPropertyDescriptors(
      PagesController.prototype,
    );
    const paths = Object.values(methods)
      .map(
        ({ value }) => Reflect.getMetadata('path', value as object) as string,
      )
      .filter((path) => path !== undefined)
      .map((path) => `/${path.replace(/^\//, '')}`);
    expect(paths.sort()).toEqual([...PAGE_ROUTES].sort());
  });
});
