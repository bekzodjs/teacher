import { DEFAULT_CONTENT } from '../default-content.js';
import { parsePlans, type Plan } from './parse-plans.js';
import { SUBJECT_PLANS } from './subject-plans.js';

const LANGS = ['uz', 'ru', 'en'] as const;
const rows = (text: string) => text.split('\n');
const plans = Object.entries(SUBJECT_PLANS);

it('hamma fanning rejasi bor', () => {
  const items = DEFAULT_CONTENT.subjects.items as { art: string }[];
  expect(plans.map(([art]) => art).sort()).toEqual(
    items.map(({ art }) => art).sort(),
  );
});

describe.each(plans)('%s rejasi', (_, plan) => {
  const { weeks, projectTitle, project, checkpoints } = plan;
  const days = weeks.flatMap((week) => week.days);
  const texts = [
    projectTitle,
    ...[...days, ...project, ...checkpoints].map(({ text }) => text),
  ];

  it('uch tilda ham yozilgan, kod belgilari juft', () => {
    for (const text of texts)
      for (const lang of LANGS) {
        expect(text[lang].trim()).not.toBe('');
        expect(text[lang].split('`').length % 2, text[lang]).toBe(1);
      }
  });

  it('har hafta 7 kun, faqat oxirgisi uzunroq bo‘lishi mumkin', () => {
    const lengths = weeks.map((week) => week.days.length);
    expect(lengths.slice(0, -1).every((length) => length === 7)).toBe(true);
    expect(lengths.at(-1)).toBeGreaterThanOrEqual(7);
  });

  it('checkpoint takrorlanmaydi', () => {
    const names = checkpoints.map(({ text }) => text.uz);
    expect(new Set(names).size).toBe(names.length);
  });

  it('ruscha matnda o‘zbekcha, inglizchada kirillcha qolmagan', () => {
    const outside = (text: string) => text.replace(/`[^`]*`/g, '');
    for (const { uz, ru, en } of texts) {
      expect(outside(ru)).not.toMatch(/[‘]/);
      expect(outside(en)).not.toMatch(/[а-яё]|o‘|g‘/i);
      expect(outside(uz)).not.toMatch(/[а-яё]/i);
    }
  });
});

it('Docker rejasi Bekzod yuborgan 30 kun va 15 ta checkpoint', () => {
  const { weeks, checkpoints } = SUBJECT_PLANS.docker;
  expect(weeks.flatMap(({ days }) => days)).toHaveLength(30);
  expect(checkpoints).toHaveLength(15);
});

describe('parsePlans', () => {
  it('hafta, kun, loyiha va checkpointlarni ajratadi', () => {
    const { css }: Record<string, Plan> = parsePlans(
      '@ css\n# A | Б | C :: X | Y | Z\n~flex~\nBir | Один | One\n! Sayt | Сайт | Site\n- Menyu | Меню | Menu\n? Tayyor | Готово | Done',
    );
    expect(css).toEqual({
      weeks: [
        {
          title: { uz: 'A', ru: 'Б', en: 'C' },
          goal: { uz: 'X', ru: 'Y', en: 'Z' },
          days: [
            { text: { uz: '`flex`', ru: '`flex`', en: '`flex`' } },
            { text: { uz: 'Bir', ru: 'Один', en: 'One' } },
          ],
        },
      ],
      projectTitle: { uz: 'Sayt', ru: 'Сайт', en: 'Site' },
      project: [{ text: { uz: 'Menyu', ru: 'Меню', en: 'Menu' } }],
      checkpoints: [{ text: { uz: 'Tayyor', ru: 'Готово', en: 'Done' } }],
    });
  });

  it('tarjima yetishmasa, darrov aytadi', () => {
    expect(() => parsePlans('@ css\n# A | B :: X | Y | Z')).toThrow('uch til');
  });
});
