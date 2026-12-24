import { Logger } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import type { Message } from './message.entity.js';
import { TelegramService } from './telegram.service.js';

const TOKEN = '123:maxfiy';
const message = {
  name: 'Aziza',
  organization: '110-maktab',
  contact: '@aziza',
  subject: 'Ishga taklif',
  text: 'Salom!',
} as Message;

const serviceWith = (env: Record<string, string>) =>
  new TelegramService({
    get: (name: string) => env[name],
  } as unknown as ConfigService);

describe('TelegramService', () => {
  const fetch = vi.fn();
  const logged = vi.spyOn(Logger.prototype, 'error').mockReturnValue(undefined);
  const service = serviceWith({
    TELEGRAM_BOT_TOKEN: TOKEN,
    TELEGRAM_CHAT_ID: '42',
  });

  beforeEach(() => {
    fetch.mockReset().mockResolvedValue({ ok: true });
    logged.mockClear();
    vi.stubGlobal('fetch', fetch);
  });
  afterAll(() => vi.unstubAllGlobals());

  const sentText = () => {
    const [, init] = fetch.mock.lastCall as [string, { body: string }];
    return (JSON.parse(init.body) as { text: string }).text;
  };

  it('xabarni bot orqali yuboradi', async () => {
    await service.notify(message);
    const [url, init] = fetch.mock.lastCall as [string, { body: string }];
    expect(url).toBe(`https://api.telegram.org/bot${TOKEN}/sendMessage`);
    expect(JSON.parse(init.body)).toMatchObject({ chat_id: '42' });
    expect(sentText()).toBe(
      'Saytdan yangi xabar: Ishga taklif\nIsm: Aziza\nTashkilot: 110-maktab\nAloqa: @aziza\n\nSalom!',
    );
  });

  it('tashkilot yozilmagan bo‘lsa, u qator chiqmaydi', async () => {
    await service.notify({ ...message, organization: '' });
    expect(sentText()).not.toContain('Tashkilot');
  });

  it.each([{}, { TELEGRAM_BOT_TOKEN: TOKEN }, { TELEGRAM_CHAT_ID: '42' }])(
    'sozlanmagan bo‘lsa (%j), hech narsa yubormaydi',
    async (env) => {
      await serviceWith(env as Record<string, string>).notify(message);
      expect(fetch).not.toHaveBeenCalled();
    },
  );

  it('Telegram xato qaytarsa, faqat jurnalga yozadi', async () => {
    fetch.mockResolvedValueOnce({ ok: false, status: 403 });
    await expect(service.notify(message)).resolves.toBeUndefined();
    expect(logged).toHaveBeenCalledWith('Telegram 403 qaytardi');
  });

  it('internet uzilsa, yiqilmaydi va token jurnalga tushmaydi', async () => {
    fetch.mockRejectedValueOnce(new TypeError(`ulanmadi: bot${TOKEN}`));
    await expect(service.notify(message)).resolves.toBeUndefined();
    expect(logged).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(logged.mock.calls)).not.toContain(TOKEN);
  });
});
