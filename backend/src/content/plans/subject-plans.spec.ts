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

describe.each(plans)('%s rejasi', (_, { weeks, project, checkpoints }) => {
  const lists = [...weeks.map(({ days }) => days), project, checkpoints];

  it('uch tilda ham qatorlar soni teng va bo‘sh qator yo‘q', () => {
    for (const list of lists)
      for (const lang of LANGS) {
        expect(rows(list[lang])).toHaveLength(rows(list.uz).length);
        expect(rows(list[lang]).every((row) => row.trim())).toBe(true);
      }
  });

  it('har hafta 7 kun, faqat oxirgisi uzunroq bo‘lishi mumkin', () => {
    const lengths = weeks.map(({ days }) => rows(days.uz).length);
    expect(lengths.slice(0, -1).every((length) => length === 7)).toBe(true);
    expect(lengths.at(-1)).toBeGreaterThanOrEqual(7);
  });

  it('mavzu takrorlanmaydi, kod belgilari juft', () => {
    for (const list of lists)
      for (const lang of LANGS)
        for (const row of rows(list[lang]))
          expect(row.split('`').length % 2, row).toBe(1);
    expect(new Set(rows(checkpoints.uz)).size).toBe(
      rows(checkpoints.uz).length,
    );
  });

  it('ruscha matnda o‘zbekcha, inglizchada kirillcha qolmagan', () => {
    const outside = (text: string) => text.replace(/`[^`]*`/g, '');
    for (const list of lists) {
      expect(outside(list.ru)).not.toMatch(/[‘]/);
      expect(outside(list.en)).not.toMatch(/[а-яё]|o‘|g‘/i);
      expect(outside(list.uz)).not.toMatch(/[а-яё]/i);
    }
  });
});

it('Docker rejasi Bekzod yuborgan 30 kun va 15 ta checkpoint', () => {
  const { weeks, checkpoints } = SUBJECT_PLANS.docker;
  expect(weeks.flatMap(({ days }) => rows(days.uz))).toHaveLength(30);
  expect(rows(checkpoints.uz)).toHaveLength(15);
});

describe('parsePlans', () => {
  it('hafta, kun, loyiha va checkpointlarni ajratadi', () => {
    const { css }: Record<string, Plan> = parsePlans(
      '@ css\n# A | Б | C :: X | Y | Z\n~flex~\nBir | Один | One\n! Sayt | Сайт | Site\n- Menyu | Меню | Menu\n? Tayyor | Готово | Done',
    );
    expect(css.weeks).toHaveLength(1);
    expect(css.weeks[0].goal.ru).toBe('Y');
    expect(css.weeks[0].days).toEqual({
      uz: '`flex`\nBir',
      ru: '`flex`\nОдин',
      en: '`flex`\nOne',
    });
    expect(css.project.en).toBe('Site\nMenu');
    expect(css.checkpoints.uz).toBe('Tayyor');
  });

  it('tarjima yetishmasa, darrov aytadi', () => {
    expect(() => parsePlans('@ css\n# A | B :: X | Y | Z')).toThrow('uch til');
  });
});
