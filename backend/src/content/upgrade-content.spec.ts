import { DEFAULT_CONTENT } from './default-content.js';
import {
  addVue,
  moveOutOfCertificates,
  upgradeSection,
  upgradeTexts,
} from './upgrade-content.js';

type Item = {
  title: { uz: string };
  text: { uz: string };
  details?: { uz: string };
  topics?: unknown[];
};
const defaults = DEFAULT_CONTENT.subjects.items as Item[];
const old = (uz: string, text = 'Mening izohim'): Item => ({
  title: { uz },
  text: { uz: text },
});
const itemsOf = (items: Item[]) =>
  upgradeSubjects({ title: 'Fanlar', items }).items as Item[];

const upgradeSubjects = (data: Record<string, unknown>) =>
  upgradeSection('subjects', data);

describe('upgradeSection: fanlar', () => {
  it('eski fanga batafsil qism qo‘shadi, admin yozganiga tegmaydi', () => {
    const [maths] = itemsOf([old('Matematika')]);
    expect(maths.text.uz).toBe('Mening izohim');
    expect(maths.details).toEqual(defaults[0].details);
    expect(maths.topics).toEqual(defaults[0].topics);
  });

  it('yetishmagan fanlarni oxiriga qo‘shadi, borini takrorlamaydi', () => {
    const names = itemsOf([old('Dasturlash'), old('Fizika')]).map(
      ({ title }) => title.uz,
    );
    expect(names.slice(0, 2)).toEqual(['Dasturlash', 'Fizika']);
    expect(names).toContain('React.js');
    expect(new Set(names).size).toBe(names.length);
    expect(names).toHaveLength(defaults.length + 1);
  });

  it('admin o‘zi qo‘shgan fanda batafsil qism bo‘sh turadi', () => {
    const [physics] = itemsOf([old('Fizika')]);
    expect(physics).toMatchObject({ details: { uz: '' }, topics: [] });
  });

  it('yangilangan yoki bo‘sh ro‘yxatga tegmaydi', () => {
    const data = { items: defaults.slice(0, 2) };
    expect(upgradeSubjects(data)).toBe(data);
    const empty = { items: [] };
    expect(upgradeSubjects(empty)).toBe(empty);
  });
});

describe('addVue', () => {
  const namesOf = (names: string[]) =>
    (
      addVue({ items: names.map((uz) => ({ title: { uz } })) }).items as Item[]
    ).map(({ title }) => title.uz);

  it('Vue.js React’dan keyin tushadi, asosiy uch fan birinchi chiqadi', () => {
    expect(
      namesOf(['Matematika', 'Informatika', 'SAT Math', 'React.js', 'Docker']),
    ).toEqual([
      'Matematika',
      'SAT Math',
      'Informatika',
      'React.js',
      'Vue.js',
      'Docker',
    ]);
  });

  it('React yo‘q bo‘lsa, oxiriga tushadi, borini takrorlamaydi', () => {
    expect(namesOf(['Fizika'])).toEqual(['Fizika', 'Vue.js']);
    expect(namesOf(['Vue.js', 'Matematika'])).toEqual(['Matematika', 'Vue.js']);
  });

  it('bo‘shatilgan yoki to‘lgan ro‘yxatga fan qo‘shmaydi', () => {
    expect(namesOf([])).toEqual([]);
    const full = Array.from({ length: 30 }, (_, index) => `Fan ${index}`);
    expect(namesOf(full)).toEqual(full);
  });
});

it('menyuga yangi band qo‘shiladi, admin yozgan nomlar qoladi', () => {
  const about = { uz: 'Biz', ru: '', en: '' };
  const { nav } = upgradeSection('ui', { nav: { about } }) as {
    nav: Record<string, unknown>;
  };
  expect(nav.about).toBe(about);
  expect(Object.keys(nav).sort()).toEqual(
    Object.keys(DEFAULT_CONTENT.ui.nav as object).sort(),
  );
  expect(upgradeSection('ui', DEFAULT_CONTENT.ui)).toBe(DEFAULT_CONTENT.ui);
});

describe('upgradeTexts', () => {
  const old = 'Har bir natijaning hujjati bor';

  it('admin tegmagan eski matn yangilanadi', () => {
    const data = { title: { uz: old, ru: '', en: '' }, cvText: 'x' };
    expect(upgradeTexts('certificates', data)).toEqual({
      title: DEFAULT_CONTENT.certificates.title,
      cvText: 'x',
    });
    expect(data.title.uz).toBe(old);
  });

  it('admin o‘zgartirgan matn va boshqa bo‘limlar qoladi', () => {
    const data = { title: { uz: 'Hujjatlar', ru: '', en: '' } };
    expect(upgradeTexts('certificates', data)).toEqual(data);
    expect(upgradeTexts('contact', data)).toEqual(data);
  });
});

describe('moveOutOfCertificates', () => {
  const title = (uz: string) => ({ title: { uz }, link: `https://${uz}` });
  const sections = (place: string) => ({
    certificates: {
      items: [title('SAT'), title('21-maktabdagi ish')],
      cvTitle: 'Rezyumem',
      cvText: 'Matn',
      photos: ['surat'],
    },
    experience: { jobs: [{ place: { uz: place } }] },
    education: { title: 'Ta’lim' },
  });

  it('sertifikatlarda faqat sertifikatlar qoladi, qolgani yo‘qolmaydi', () => {
    const all = moveOutOfCertificates(sections('21-sonli maktab'));
    expect(all).toEqual({
      certificates: { items: [title('SAT')] },
      experience: {
        jobs: [
          {
            place: { uz: '21-sonli maktab' },
            link: 'https://21-maktabdagi ish',
          },
        ],
        cvTitle: 'Rezyumem',
        cvText: 'Matn',
      },
      education: { title: 'Ta’lim', photos: ['surat'] },
    });
    expect(moveOutOfCertificates(all)).toBe(all);
  });

  it('hujjatning ish joyi topilmasa, hujjat joyida qoladi', () => {
    const all = moveOutOfCertificates(sections('Boshqa maktab'));
    expect(all.certificates.items).toHaveLength(2);
    expect(all.experience.jobs).toEqual([
      { place: { uz: 'Boshqa maktab' }, link: '' },
    ]);
  });
});

describe('upgradeSection: ta’lim suratlari', () => {
  type Education = {
    universities: { photo: string; credit: { author: string } }[];
    photos: { image: string }[];
  };
  const upgrade = (data: Record<string, unknown>) =>
    upgradeSection('education', data) as Education;
  const buildings = [
    '/images/talim/pedagogik-markaz.webp',
    '/images/talim/najot-talim-markazi.webp',
  ];
  const graduation = { image: '/images/talim/bitiruv-marosimi.webp' };
  const old = {
    universities: [
      {
        photo: '/images/talim/milliy-universitet.webp',
        credit: { author: 'Mina' },
      },
      {
        photo: '/images/tatu.jpg',
        credit: { author: 'Humoyun' },
        name: 'TATU',
      },
    ],
    photos: [graduation],
  };

  it('TATU surati muallifi bilan almashadi, Najot Ta’lim binosi bitiruvdan oldin chiqadi', () => {
    const { universities, photos } = upgrade(old);
    expect(universities[0]).toEqual(old.universities[0]);
    expect(universities[1]).toMatchObject({
      name: 'TATU',
      photo: '/images/talim/tatu-bino.webp',
      credit: { author: '' },
    });
    expect(photos.map(({ image }) => image)).toEqual([
      ...buildings,
      graduation.image,
    ]);
  });

  it('avvalgi yangilanishdan keyin ham pedagogik markaz surati qo‘shiladi', () => {
    const { universities } = upgrade(old);
    const najot = { image: '/images/najot-talim-bino.jpg' };
    const { photos } = upgrade({ universities, photos: [najot, graduation] });
    expect(photos.map(({ image }) => image)).toEqual([
      ...buildings,
      graduation.image,
    ]);
  });

  it('bir marta ishlaydi: keyin o‘chirilgan surat qaytmaydi', () => {
    const edited = { ...upgrade(old), photos: [graduation] };
    expect(upgrade(edited)).toBe(edited);
  });
});

describe('upgradeSection: kunma-kun reja', () => {
  const six = { value: { uz: '6' }, label: { uz: 'mavzu' } };
  const own = { value: { uz: 'UZ / RU' }, label: { uz: 'dars tili' } };
  const saved = (uz: string) => ({
    ...old(uz),
    details: { uz: 'Admin matni' },
    facts: [six, own],
  });

  it('“6 mavzu” o‘rniga tayyor reja qo‘yiladi, qolgani o‘zgarmaydi', () => {
    const [react] = itemsOf([saved('React.js')]) as Record<string, unknown>[];
    expect(react.facts).toEqual([own]);
    expect(react.details).toEqual({ uz: 'Admin matni' });
    expect(react.plan).toEqual(
      (defaults as Record<string, unknown>[]).find(
        ({ title }) => (title as { uz: string }).uz === 'React.js',
      )!.plan,
    );
  });

  it('admin qo‘shgan fanda reja bo‘sh, keyin o‘chirilgan reja qaytmaydi', () => {
    const items = itemsOf([saved('Fizika')]) as Record<string, unknown>[];
    expect(items).toHaveLength(1);
    expect(items[0].plan).toMatchObject({ weeks: [] });
    const data = { items };
    expect(upgradeSubjects(data)).toBe(data);
  });

  it('matn ko‘rinishida saqlangan reja bandlarga bo‘linadi, admin yozgani yo‘qolmaydi', () => {
    const text = (uz: string, ru = '', en = '') => ({ uz, ru, en });
    const plan = {
      weeks: [
        {
          title: text('Asos'),
          goal: text(''),
          days: text('Bir\nMening kunim\n', 'Один'),
        },
      ],
      project: text('Sayt\nMenyu', 'Сайт\nМеню'),
      checkpoints: text(''),
    };
    const items = itemsOf([{ ...saved('React.js'), plan } as Item]) as Record<
      string,
      unknown
    >[];
    expect(items[0].plan).toEqual({
      weeks: [
        {
          title: text('Asos'),
          goal: text(''),
          days: [{ text: text('Bir', 'Один') }, { text: text('Mening kunim') }],
        },
      ],
      projectTitle: text('Sayt', 'Сайт'),
      project: [{ text: text('Menyu', 'Меню') }],
      checkpoints: [],
    });
    const data = { items };
    expect(upgradeSubjects(data)).toBe(data);
  });
});

it('sertifikat surati yangi kesilganiga almashadi, admin yuklagani qoladi', () => {
  const old = '/images/najot-talim-sertifikat.jpg';
  const { cover } = DEFAULT_CONTENT.certificates;
  const own = { image: '/uploads/a.webp' };
  const upgraded = upgradeSection('certificates', {
    cover: old,
    items: [{ image: old }, own],
  });
  expect(upgraded).toEqual({ cover, items: [{ image: cover }, own] });
  expect(upgradeSection('certificates', upgraded)).toBe(upgraded);
});

it('rasmlarning eski manzili papkali WebP ga almashadi, yuklangan rasm qoladi', () => {
  const data = {
    portrait: '/images/portret.webp',
    face: '/images/yuz.jpg',
    items: [{ logo: '/images/tatu-logo.jpg' }, { logo: '/uploads/yuz.jpg' }],
  };
  const upgraded = upgradeSection('person', data);
  expect(upgraded).toEqual({
    portrait: '/images/portret/portret.webp',
    face: '/images/portret/yuz.webp',
    items: [
      { logo: '/images/logolar/tatu-logo.webp' },
      { logo: '/uploads/yuz.jpg' },
    ],
  });
  expect(upgradeSection('person', upgraded)).toBe(upgraded);
});

describe('upgradeSection: aloqa', () => {
  const contact = (title: object) => ({ title, text: {}, subjects: [] });

  it('bir qatorli sarlavhani savoldan keyin ikkiga bo‘ladi', () => {
    const data = contact({
      uz: 'O‘qituvchi kerakmi? Gaplashaylik',
      ru: 'Нужен учитель? Давайте поговорим',
      en: 'Write to me',
    });
    const result = upgradeSection('contact', data);
    expect(result.title).toEqual({
      uz: 'O‘qituvchi kerakmi?',
      ru: 'Нужен учитель?',
      en: 'Write to me',
    });
    expect(result.accent).toEqual({
      uz: 'Gaplashaylik',
      ru: 'Давайте поговорим',
      en: '',
    });
    expect(upgradeSection('contact', result)).toBe(result);
  });

  it('formaning yangi yozuvlarini qo‘shadi, admin yozganiga tegmaydi', () => {
    const name = { uz: 'Ism', ru: '', en: '' };
    const result = upgradeSection('ui', { form: { name } });
    expect(result.form).toMatchObject({
      name,
      nameHint: { uz: 'Ismingizni yozing' },
    });
    expect(upgradeSection('ui', result)).toBe(result);
  });
});
