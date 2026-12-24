import { DEFAULT_CONTENT } from './default-content.js';

type Data = Record<string, unknown>;
type Subject = Record<string, unknown> & { title: { uz: string } };

const NO_PLAN = {
  weeks: [],
  projectTitle: { uz: '', ru: '', en: '' },
  project: [],
  checkpoints: [],
};

type Text = Record<'uz' | 'ru' | 'en', string>;
type TextPlan = {
  weeks: { title: Text; goal: Text; days: Text }[];
  project: Text;
  checkpoints: Text;
};

/** Rejaning birinchi ko'rinishida kunlar bitta matn edi, har qatorda bittadan. */
const isTextPlan = (plan: unknown): plan is TextPlan =>
  !Array.isArray((plan as Data).project);

function splitTextPlan({ weeks, project, checkpoints }: TextPlan) {
  const rows = ({ uz, ru, en }: Text) => {
    const [ruRows, enRows] = [ru, en].map((text) => text.split('\n'));
    return uz
      .split('\n')
      .map((text, index) => ({
        text: {
          uz: text.trim(),
          ru: ruRows[index]?.trim() ?? '',
          en: enRows[index]?.trim() ?? '',
        },
      }))
      .filter(({ text }) => text.uz);
  };
  const [title, ...tasks] = rows(project);
  return {
    weeks: weeks.map((week) => ({ ...week, days: rows(week.days) })),
    projectTitle: title?.text ?? NO_PLAN.projectTitle,
    project: tasks,
    checkpoints: rows(checkpoints),
  };
}

/**
 * Kunma-kun reja paydo bo'lguncha fan sahifasida "6 mavzu" degan umumiy katak turardi.
 * Uni olib tashlab, o'rniga tayyor rejani qo'yadi. Rejasi bor (bo'sh bo'lsa ham) fanga tegmaydi.
 */
function upgradePlans(data: Data) {
  const saved = (data.items ?? []) as Subject[];
  if (saved.every((item) => 'plan' in item && !isTextPlan(item.plan)))
    return data;
  type Fact = { value: { uz: string }; label: { uz: string } };
  const items = saved.map((item) => {
    if ('plan' in item)
      return isTextPlan(item.plan)
        ? { ...item, plan: splitTextPlan(item.plan) }
        : item;
    const known = (DEFAULT_CONTENT.subjects.items as Subject[]).find(
      ({ title }) => title.uz === item.title.uz,
    );
    return {
      ...item,
      facts: ((item.facts ?? []) as Fact[]).filter(
        ({ value, label }) => !(value.uz === '6' && label.uz === 'mavzu'),
      ),
      plan: known?.plan ?? NO_PLAN,
    };
  });
  return { ...data, items };
}

/** Fanlarda batafsil qism yo'q paytdagi yozuv. */
export const hasOldSubjects = ({ items = [] }: Data) =>
  (items as Subject[]).length > 0 &&
  !(items as Subject[]).some((item) => 'details' in item);

/**
 * Avval fanlarda faqat nom va izoh bor edi. O'sha paytda saqlangan ro'yxatga
 * batafsil matn va mavzularni, so'ng yangi fanlarni qo'shadi.
 * O'zgartirilgan nom, izoh va rasmlar qoladi. Yangilangan ro'yxatga qayta tegmaydi,
 * shuning uchun admin o'chirgan fan qaytib chiqmaydi.
 */
function upgradeSubjects(data: Data) {
  const saved = (data.items ?? []) as Subject[];
  if (!hasOldSubjects(data)) return data;

  const defaults = DEFAULT_CONTENT.subjects.items as Subject[];
  const sameTitle = (list: Subject[], { title }: Subject) =>
    list.find((item) => item.title.uz === title.uz);
  const items = [
    ...saved.map((item) => {
      const known = sameTitle(defaults, item);
      return {
        ...item,
        details: known?.details ?? { uz: '', ru: '', en: '' },
        facts: known?.facts ?? [],
        topics: known?.topics ?? [],
        result: known?.result ?? { uz: '', ru: '', en: '' },
        plan: known?.plan ?? NO_PLAN,
      };
    }),
    ...defaults.filter((item) => !sameTitle(saved, item)),
  ];
  return { ...data, items: items.slice(0, 30) };
}

/** Ish beruvchi birinchi ko'radigan fanlar. */
const FIRST_SUBJECTS = ['Matematika', 'SAT Math', 'Informatika'];

/**
 * Vue.js ni React'dan keyin qo'shadi va asosiy uch fanni ro'yxat boshiga chiqaradi.
 * Bir marta chaqiriladi (ContentService), shuning uchun admin keyin o'chirgan fan qaytib
 * chiqmaydi, o'zgartirgan tartibi ham buzilmaydi.
 */
export function addVue(data: Data): Data {
  const saved = (data.items ?? []) as Subject[];
  const indexOf = (name: string) =>
    saved.findIndex(({ title }) => title.uz === name);
  const items = [...saved];
  const vue = (DEFAULT_CONTENT.subjects.items as Subject[]).find(
    ({ title }) => title.uz === 'Vue.js',
  )!;
  if (saved.length && saved.length < 30 && indexOf('Vue.js') < 0)
    items.splice(indexOf('React.js') + 1 || items.length, 0, vue);
  const first = FIRST_SUBJECTS.flatMap((name) => saved[indexOf(name)] ?? []);
  return {
    ...data,
    items: [...first, ...items.filter((item) => !first.includes(item))],
  };
}

/** Menyu va aloqa formasiga keyin qo'shilgan yozuvlar eski yozuvda yo'q. */
function upgradeUi(data: Data) {
  let result = data;
  for (const name of ['nav', 'form']) {
    const saved = data[name] as Data | undefined;
    const missing = Object.entries(DEFAULT_CONTENT.ui[name] as Data).filter(
      ([key]) => saved && !(key in saved),
    );
    if (missing.length)
      result = {
        ...result,
        [name]: { ...saved, ...Object.fromEntries(missing) },
      };
  }
  return result;
}

/** Avval sarlavha bir qator edi: birinchi savoldan keyingi gap rangli ikkinchi qatorga o'tadi. */
function upgradeContact(data: Data): Data {
  if (data.accent) return data;
  const title: Data = {};
  const accent: Data = {};
  for (const [lang, text] of Object.entries(data.title as Data)) {
    const [, first, rest] = /^(.*?\?)\s+(.+)$/s.exec(text as string) ?? [];
    title[lang] = first ?? text;
    accent[lang] = rest ?? '';
  }
  return { ...data, title, accent };
}

/**
 * Avval sertifikatlar bo'limida rezyume oynasi, bitiruv suratlari va ish joyidan hujjat ham bor edi.
 * Ularni admin kiritgan holida tajriba va ta'lim bo'limlariga o'tkazadi.
 */
export function moveOutOfCertificates(all: Record<string, Data>) {
  const { cvTitle, cvText, photos, ...certificates } = all.certificates;
  if (photos === undefined) return all;
  type Item = { title: { uz: string }; link: string };
  type Job = { place: { uz: string }; link?: string };
  const items = certificates.items as Item[];
  const document = items.find(({ title }) => title.uz === '21-maktabdagi ish');
  let jobs = (all.experience.jobs as Job[]).map((job) => ({
    ...job,
    link: job.link ?? '',
  }));
  const school = jobs.find(({ place }) => place.uz.startsWith('21-'));
  // Ish joyi o'chirilgan bo'lsa, hujjat yo'qolmasin: sertifikatlarda qoladi.
  const moves = document && school;
  if (moves)
    jobs = jobs.map((job) =>
      job === school ? { ...job, link: document.link } : job,
    );
  return {
    ...all,
    certificates: {
      ...certificates,
      items: moves ? items.filter((item) => item !== document) : items,
    },
    experience: { ...all.experience, jobs, cvTitle, cvText },
    education: { ...all.education, photos },
  };
}

/**
 * Bekzod yuborgan yangi suratlar: TATU binosi almashadi, bitiruv suratidan oldin
 * pedagogik markaz va Najot Ta'lim binosi qo'shiladi. Belgisi eski fayl nomlari, shuning
 * uchun bir marta ishlaydi va admin keyin o'chirgan surat qaytib chiqmaydi.
 */
const OLD_TATU = '/images/tatu.jpg';
const OLD_NAJOT = '/images/najot-talim-bino.jpg';

function upgradeEducation(data: Data) {
  type Photo = { image: string };
  const { photos: known, universities: defaults } = DEFAULT_CONTENT.education;
  const universities = (data.universities ?? []) as Data[];
  const photos = (data.photos ?? []) as Photo[];
  const hasOldTatu = universities.some((item) => item.photo === OLD_TATU);
  if (!hasOldTatu && !photos.some(({ image }) => image === OLD_NAJOT))
    return data;

  const { photo, credit } = (defaults as Data[])[1];
  const buildings = (known as Photo[]).slice(0, 2);
  return {
    ...data,
    universities: universities.map((item) =>
      item.photo === OLD_TATU ? { ...item, photo, credit } : item,
    ),
    photos: [
      ...buildings,
      ...photos.filter(({ image }) => image !== OLD_NAJOT),
    ],
  };
}

/** Nomi, formati yoki papkasi almashgan rasmlar. Admin yuklagan rasmlar (/uploads) bu yerga kirmaydi. */
const MOVED_IMAGES: Record<string, string> = {
  // Chetidagi oq-kulrang hoshiyasiz qayta kesilgan.
  '/images/najot-talim-sertifikat.jpg':
    '/images/sertifikatlar/najot-talim-sertifikati.webp',
  '/images/portret.webp': '/images/portret/portret.webp',
  '/images/yuz.jpg': '/images/portret/yuz.webp',
  '/images/milliy-universitet.jpg': '/images/talim/milliy-universitet.webp',
  '/images/tatu-bino.jpg': '/images/talim/tatu-bino.webp',
  '/images/pedagogik-markaz.jpg': '/images/talim/pedagogik-markaz.webp',
  '/images/najot-talim-markazi.jpg': '/images/talim/najot-talim-markazi.webp',
  '/images/bitiruv-marosimi.jpg': '/images/talim/bitiruv-marosimi.webp',
  '/images/najot-talim-sertifikati.jpg':
    '/images/sertifikatlar/najot-talim-sertifikati.webp',
  '/images/sat-matematika.png': '/images/sertifikatlar/sat-matematika.webp',
  '/images/ielts-ballar.png': '/images/sertifikatlar/ielts-ballar.webp',
  '/images/milliy-logo.jpg': '/images/logolar/milliy-logo.webp',
  '/images/tatu-logo.jpg': '/images/logolar/tatu-logo.webp',
  // Najot Ta'lim o'zining yangi belgisiga o'tgan.
  '/images/logolar/najot-talim-logo.webp':
    '/images/logolar/najot-talim-belgisi.webp',
  '/images/najot-talim-logo.png': '/images/logolar/najot-talim-belgisi.webp',
};

/** Bo'limning istalgan joyidagi eski rasm manzilini yangisiga almashtiradi. O'zgarmasa, o'zini qaytaradi. */
function moveImages<T>(value: T): T {
  if (typeof value === 'string')
    return (MOVED_IMAGES[value] as T | undefined) ?? value;
  if (typeof value !== 'object' || value === null) return value;
  const entries = Object.entries(value);
  const moved = entries.map(([key, item]) => [key, moveImages(item)]);
  if (entries.every(([, item], index) => item === moved[index][1]))
    return value;
  return Array.isArray(value)
    ? (moved.map(([, item]) => item as unknown) as T)
    : (Object.fromEntries(moved) as T);
}

/** Avval saqlangan bo'limni hozirgi sxemaga moslaydi. Moslangan bo'limga tegmaydi. */
export function upgradeSection(key: string, data: Data): Data {
  return moveImages(upgradeFields(key, data));
}

function upgradeFields(key: string, data: Data): Data {
  if (key === 'subjects') return upgradePlans(upgradeSubjects(data));
  if (key === 'ui') return upgradeUi(data);
  if (key === 'contact') return upgradeContact(data);
  if (key === 'education') return upgradeEducation(data);
  if (key === 'experience')
    return {
      ...data,
      jobs: (data.jobs as Data[]).map((job) => ({ link: '', ...job })),
    };
  return data;
}

/** Yangi fanlar va rus tilidagi darslar qo'shilgach eskirgan boshlang'ich matnlar. */
const OLD_TEXTS: [section: string, path: string[], uz: string][] = [
  [
    'hero',
    ['lead'],
    'Men Bekzod Toxtamuratovman. Maktabda to‘rt o‘quv yili matematika va informatikadan dars berdim. Shu tajribani maktabingiz yoki o‘quv markazingizga olib kelishga tayyorman.',
  ],
  [
    'about',
    ['text'],
    'O‘quvchilarimni oliygohga tayyorlayman, o‘z bilimimni ham imtihonlarda sinab ko‘raman. Dasturlashni ham bilaman, shuning uchun informatikani amaliyotga tayanib o‘rgataman.',
  ],
  [
    'scores',
    ['ielts', 'text'],
    'IELTS shkalasida 6 ball “competent user”, CEFR bo‘yicha B2 daraja. Matematikadagi 790 bilan kuchli juftlik: SAT masalalari ingliz tilida yoziladi, men ularni o‘zbekcha tushuntirib beraman.',
  ],
  ['certificates', ['title'], 'Har bir natijaning hujjati bor'],
];

/** Admin o'zgartirmagan eski matnni yangisiga almashtiradi, o'zgartirganiga tegmaydi. */
export function upgradeTexts(key: string, data: Data): Data {
  const result = structuredClone(data);
  for (const [section, path, uz] of OLD_TEXTS) {
    if (section !== key) continue;
    const last = path.at(-1)!;
    const parentIn = (from: Data) =>
      path.slice(0, -1).reduce((part, name) => part[name] as Data, from);
    const parent = parentIn(result);
    if ((parent[last] as { uz: string }).uz === uz)
      parent[last] = parentIn(DEFAULT_CONTENT[key])[last];
  }
  return result;
}
