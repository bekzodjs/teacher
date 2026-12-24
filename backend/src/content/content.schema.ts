/**
 * Saytdagi tahrirlanadigan hamma narsa shu yerda tasvirlangan.
 * Admin paneldagi formalar ham, serverdagi tekshiruv ham shundan yasaladi:
 * yangi maydon kerak bo'lsa, shu yerga, defaults/ papkasiga va
 * frontend/src/content.ts dagi turga qo'shing.
 */
export const LANGS = ['uz', 'ru', 'en'] as const;
const ICONS = [
  'medal',
  'globe',
  'book',
  'code',
  'school',
  'pin',
  'check',
  'phone',
  'mail',
  'send',
  'calc',
  'graph',
  'shape',
  'wave',
  'chart',
  'clock',
  'target',
  'text',
  'table',
  'laptop',
  'layers',
  'link',
  'lock',
  'play',
  'loop',
  'bug',
  'branch',
  'box',
  'server',
  'gear',
  'users',
  'image',
  'form',
  'palette',
  'grid',
  'mobile',
  'search',
] as const;
const ARTS = [
  'maths',
  'informatics',
  'sat',
  'programming',
  'book',
  // Quyidagilar o‘z logosi bilan, "Dasturlash texnologiyalari" qatorida chiqadi.
  'html',
  'css',
  'javascript',
  'typescript',
  'react',
  'vue',
  'nextjs',
  'tailwind',
  'node',
  'nestjs',
  'express',
  'postgresql',
  'docker',
  'git',
  'python',
  'flutter',
] as const;

/** Metodning rasmi va jonli misoli. "own" tanlansa, belgi chiqadi. */
const METHOD_ARTS = ['brainstorm', 'cluster', 'kwl', 'project', 'own'] as const;

type Base = { key: string; label: string; help?: string };
export type Field =
  | (Base & {
      type: 'text' | 'translated';
      max: number;
      long?: boolean;
      required?: boolean;
    })
  | (Base & { type: 'number'; min: number; max: number })
  | (Base & { type: 'boolean' })
  | (Base & {
      type: 'choice';
      preview: 'icon' | 'art' | 'method';
      options: readonly string[];
    })
  | (Base & { type: 'image'; required?: boolean })
  | (Base & { type: 'link'; required?: boolean; pdf?: boolean })
  | (Base & { type: 'group'; fields: Field[] })
  | (Base & { type: 'list'; itemName: string; max: number; fields: Field[] });

export type Section = { key: string; label: string; fields: Field[] };

type Extra = { help?: string; required?: boolean };
/** Bir xil yoziladigan matn: ism, raqam, taxallus. */
const text = (
  key: string,
  label: string,
  max: number,
  extra: Extra = {},
): Field => ({
  key,
  label,
  type: 'text',
  max,
  required: true,
  ...extra,
});
/** Uch tildagi matn. Ruscha yoki inglizchasi bo'sh qolsa, sayt o'zbekchasini ko'rsatadi. */
const line = (
  key: string,
  label: string,
  max = 90,
  extra: Extra = {},
): Field => ({
  key,
  label,
  type: 'translated',
  max,
  required: true,
  ...extra,
});
const paragraph = (
  key: string,
  label: string,
  max = 400,
  extra: Extra = {},
): Field => ({
  key,
  label,
  type: 'translated',
  max,
  long: true,
  ...extra,
});
const image = (key: string, label: string, extra: Extra = {}): Field => ({
  key,
  label,
  type: 'image',
  ...extra,
});
const link = (
  key: string,
  label: string,
  extra: Extra & { pdf?: boolean } = {},
): Field => ({
  key,
  label,
  type: 'link',
  ...extra,
});
const icon: Field = {
  key: 'icon',
  label: 'Belgi',
  type: 'choice',
  preview: 'icon',
  options: ICONS,
};
const list = (
  key: string,
  label: string,
  itemName: string,
  max: number,
  fields: Field[],
  help?: string,
): Field => ({ key, label, type: 'list', itemName, max, fields, help });
const group = (
  key: string,
  label: string,
  fields: Field[],
  help?: string,
): Field => ({
  key,
  label,
  type: 'group',
  fields,
  help,
});

const PRIVATE =
  'Pasport raqami yoki tug‘ilgan sana ko‘rinib turgan rasmni qo‘ymang, avval kesib oling.';

const CODE_HELP = 'Buyruq va kodni `shunday` belgi ichiga oling.';

export const SECTIONS: Section[] = [
  {
    key: 'person',
    label: 'Shaxsiy ma’lumotlar',
    fields: [
      text('name', 'Ism va familiya', 40),
      line('role', 'Kasb', 60),
      image('portrait', 'Bosh sahifadagi portret', {
        required: true,
        help: 'Foni olib tashlangan PNG yoki WebP eng chiroyli chiqadi.',
      }),
      image('face', '“Men haqimda” qismidagi dumaloq rasm', {
        required: true,
        help: 'Yuzingiz o‘rtada turgan kvadrat rasm.',
      }),
      link('cv', 'Rezyume (PDF)', {
        required: true,
        pdf: true,
        help: 'Yangi PDF yuklang yoki havolasini qo‘ying.',
      }),
      text('phone', 'Telefon', 25),
      text('telegram', 'Telegram', 40, { help: 'Faqat nomi, @ belgisisiz.' }),
      text('email', 'Email', 80),
      text('instagram', 'Instagram', 30, {
        required: false,
        help: 'Faqat nomi, @ belgisisiz.',
      }),
      text('linkedin', 'LinkedIn', 60, {
        required: false,
        help: 'linkedin.com/in/ dan keyingi qismi.',
      }),
      text('github', 'GitHub', 40, {
        required: false,
        help: 'github.com/ dan keyingi qismi.',
      }),
      line('address', 'Manzil', 80),
      link('map', 'Xaritadagi joy (havola)', {
        help: 'Manzil bosilganda shu xarita ochiladi. Bo‘sh qolsa, manzil bosilmaydi.',
      }),
    ],
  },
  {
    key: 'hero',
    label: 'Bosh qism',
    fields: [
      line('title', 'Katta sarlavha', 90),
      paragraph('lead', 'Tanishtiruv', 320),
      list('facts', 'Qisqa faktlar', 'fakt', 6, [
        icon,
        line('text', 'Matn', 40),
      ]),
    ],
  },
  {
    key: 'about',
    label: 'Men haqimda',
    fields: [
      line('title', 'Sarlavha', 70),
      paragraph('text', 'Matn', 600),
      list('points', 'Yutuqlar', 'yutuq', 10, [line('text', 'Matn', 160)]),
      line('noteTitle', 'Ajratib ko‘rsatilgan gap', 80, {
        required: false,
        help: 'Bosh qismdan keyin sariq tasmada chiqadi. Bo‘sh qolsa, tasma ko‘rinmaydi.',
      }),
      paragraph('noteText', 'Ajratib ko‘rsatilgan gapning izohi', 250),
    ],
  },
  {
    key: 'subjects',
    label: 'Fanlar',
    fields: [
      line('title', 'Sarlavha', 70),
      paragraph('text', 'Matn', 250),
      line('techTitle', 'Texnologiyalar sarlavhasi', 70, { required: false }),
      list('items', 'Fanlar', 'fan', 30, [
        line('title', 'Nomi', 40),
        line('text', 'Izoh', 120, { required: false }),
        {
          key: 'art',
          label: 'Tayyor rasm yoki logo',
          type: 'choice',
          preview: 'art',
          options: ARTS,
        },
        image('image', 'O‘z rasmingiz', {
          help: 'Yuklasangiz, tayyor rasm o‘rnida shu chiqadi.',
        }),
        paragraph('details', 'Batafsil matn', 600, {
          help: 'Fanning o‘z sahifasida chiqadi. Matn va mavzular bo‘sh bo‘lsa, sahifa ochilmaydi.',
        }),
        list('facts', 'Qisqa faktlar', 'fakt', 4, [
          line('value', 'Qiymat', 20),
          line('label', 'Izoh', 40),
        ]),
        list('topics', 'Mavzular', 'mavzu', 12, [
          icon,
          line('title', 'Nomi', 60),
          line('text', 'Izoh', 160, { required: false }),
        ]),
        paragraph('result', 'O‘quvchi oxirida nima qila oladi', 300),
        group('plan', 'Kunma-kun reja', [
          list('weeks', 'Haftalar', 'hafta', 30, [
            line('title', 'Nomi', 80),
            line('goal', 'Maqsad', 160, { required: false }),
            list(
              'days',
              'Kunlar',
              'kun',
              31,
              [line('text', 'Mavzu', 200, { help: CODE_HELP })],
              'Kun raqamlari va jami kunlar o‘zi hisoblanadi. Kuni yo‘q hafta saytda chiqmaydi.',
            ),
          ]),
          line('projectTitle', 'Yakuniy loyiha nomi', 120, { required: false }),
          list('project', 'Yakuniy loyiha talablari', 'talab', 20, [
            line('text', 'Talab', 200, { help: CODE_HELP }),
          ]),
          list(
            'checkpoints',
            'Muhim checkpointlar',
            'checkpoint',
            40,
            [line('text', 'Checkpoint', 200, { help: CODE_HELP })],
            'O‘quvchi ularni o‘z brauzerida belgilab boradi, foiz o‘zi hisoblanadi.',
          ),
        ]),
      ]),
    ],
  },
  {
    key: 'methods',
    label: 'Metodlar',
    fields: [
      line('title', 'Sarlavha', 70),
      paragraph('text', 'Matn', 250),
      list('items', 'Metodlar', 'metod', 12, [
        line('title', 'Nomi', 40),
        line('text', 'Izoh', 120, { required: false }),
        {
          key: 'art',
          label: 'Tayyor rasm va jonli misol',
          type: 'choice',
          preview: 'method',
          options: METHOD_ARTS,
        },
        icon,
        paragraph('details', 'Batafsil matn', 600, {
          help: 'Metodning o‘z sahifasida chiqadi. Matn va bosqichlar bo‘sh bo‘lsa, sahifa ochilmaydi.',
        }),
        list('steps', 'Dars bosqichlari', 'bosqich', 8, [
          line('title', 'Nomi', 60),
          line('text', 'Izoh', 200, { required: false }),
        ]),
        list('examples', 'Fanlardagi misollar', 'misol', 6, [
          line('title', 'Fan', 60),
          paragraph('text', 'Misol', 300),
        ]),
        paragraph('result', 'O‘quvchiga nima beradi', 300),
      ]),
    ],
  },
  {
    key: 'scores',
    label: 'SAT, IELTS va ballar',
    fields: [
      group('sat', 'SAT Math', [
        { key: 'score', label: 'Ball', type: 'number', min: 0, max: 1600 },
        {
          key: 'min',
          label: 'Eng past ball',
          type: 'number',
          min: 0,
          max: 1600,
        },
        {
          key: 'max',
          label: 'Eng yuqori ball',
          type: 'number',
          min: 1,
          max: 1600,
        },
        line('title', 'Sarlavha', 90),
        paragraph('text', 'Matn', 500),
        line('percentile', 'Persentil', 40, { required: false }),
        paragraph('percentileText', 'Persentil izohi', 400),
        image('image', 'Natija rasmi', { help: PRIVATE }),
        link('link', 'Sertifikat havolasi', { pdf: true }),
        line('button', 'Tugma matni', 40),
      ]),
      group('ielts', 'IELTS', [
        { key: 'score', label: 'Umumiy ball', type: 'number', min: 0, max: 9 },
        line('title', 'Sarlavha', 90),
        list('skills', 'Bo‘limlar', 'bo‘lim', 4, [
          text('name', 'Nomi', 20),
          { key: 'score', label: 'Ball', type: 'number', min: 0, max: 9 },
        ]),
        paragraph('text', 'Matn', 500),
        image('image', 'Natija rasmi', { help: PRIVATE }),
        line('button', 'Tugma matni', 40),
      ]),
      list(
        'others',
        'Boshqa imtihonlar',
        'imtihon',
        12,
        [
          line('name', 'Imtihon nomi', 60),
          text('score', 'Ball yoki daraja', 10),
          text('max', 'Eng yuqori ball', 10, { required: false }),
          line('text', 'Izoh', 160, { required: false }),
          image('image', 'Sertifikat rasmi', { help: PRIVATE }),
          link('link', 'Sertifikat havolasi', { pdf: true }),
        ],
        'Masalan, milliy sertifikat yoki CEFR. SAT va IELTS ostida chiqadi.',
      ),
    ],
  },
  {
    key: 'reviews',
    label: 'O‘quvchilar fikri',
    fields: [
      line('title', 'Sarlavha', 70),
      paragraph('text', 'Matn', 250),
      list(
        'items',
        'Fikrlar',
        'fikr',
        60,
        [
          text('name', 'Ismi', 60),
          line('about', 'Kim', 60, {
            required: false,
            help: 'Masalan: 11-sinf o‘quvchisi yoki talaba.',
          }),
          line('start', 'Nimadan boshlagan', 60, { required: false }),
          line('result', 'Qanday natijaga chiqqan', 60, { required: false }),
          paragraph('text', 'Fikri', 1000, { required: true }),
          image('image', 'Rasmi', {
            help: 'Shart emas. O‘quvchi 18 yoshga to‘lmagan bo‘lsa, ota-onasidan ruxsat oling.',
          }),
        ],
        'Birinchi fikr katta ko‘rinishda chiqadi. Ro‘yxat bo‘sh bo‘lsa, bo‘lim saytda ko‘rinmaydi.',
      ),
      line('formTitle', 'Fikr yozish sahifasi: sarlavha', 70),
      paragraph('formText', 'Fikr yozish sahifasi: matn', 300),
    ],
  },
  {
    key: 'education',
    label: 'Ta’lim',
    fields: [
      line('title', 'Sarlavha', 100),
      line('languages', 'Tillar', 200, { required: false }),
      list('universities', 'O‘qigan joylarim', 'o‘qish joyi', 8, [
        line('name', 'Nomi', 140),
        line('status', 'Holati va yillari', 50),
        {
          key: 'current',
          label: 'Hozir shu yerda o‘qiyapman',
          type: 'boolean',
        },
        line('field', 'Yo‘nalish', 90, { required: false }),
        paragraph('text', 'Matn', 350),
        image('photo', 'Bino rasmi'),
        image('logo', 'Logotip'),
        group(
          'credit',
          'Rasm muallifi',
          [
            text('author', 'Muallif', 60, { required: false }),
            link('source', 'Rasm manbasi'),
            text('license', 'Litsenziya', 40, { required: false }),
            link('licenseUrl', 'Litsenziya havolasi'),
          ],
          'Internetdan olingan rasm uchun. O‘zingiz olgan rasmda bo‘sh qoldiring.',
        ),
      ]),
      list('courses', 'Kurslar va malaka oshirish', 'kurs', 12, [
        line('title', 'Nomi', 100),
        line('place', 'Qayerda', 120),
        line('text', 'Izoh', 160, { required: false }),
      ]),
      list('photos', 'Suratlar', 'surat', 24, [
        image('image', 'Surat', { required: true }),
        line('caption', 'Izoh', 100, { required: false }),
      ]),
    ],
  },
  {
    key: 'experience',
    label: 'Ish tajribasi',
    fields: [
      line('title', 'Sarlavha', 70),
      list('jobs', 'Ish joylarim', 'ish joyi', 20, [
        line('role', 'Lavozim', 80),
        line('place', 'Ish joyi', 100),
        line('when', 'Vaqti', 60),
        paragraph('text', 'Matn', 400),
        link('link', 'Hujjat havolasi', {
          pdf: true,
          help: 'Ish joyidan hujjat bo‘lsa, shu yerga qo‘ying.',
        }),
      ]),
      line('cvTitle', 'Rezyume oynasi sarlavhasi', 70),
      paragraph('cvText', 'Rezyume oynasi matni', 200),
    ],
  },
  {
    key: 'certificates',
    label: 'Sertifikatlar',
    fields: [
      line('title', 'Sarlavha', 70),
      image('cover', 'Katta ko‘rinadigan sertifikat', { help: PRIVATE }),
      line('coverTitle', 'Katta sertifikat sarlavhasi', 80, {
        required: false,
      }),
      paragraph('coverText', 'Katta sertifikat izohi', 250),
      image('coverLogo', 'Katta sertifikatni bergan markaz logosi'),
      line('motto', 'Ro‘yxat ostidagi qo‘lyozma gap', 60, {
        required: false,
        help: 'Bo‘sh qolsa, chiqmaydi.',
      }),
      list('items', 'Sertifikatlar', 'sertifikat', 40, [
        line('title', 'Nomi', 80),
        line('text', 'Kim bergan, qachon', 100, { required: false }),
        icon,
        image('image', 'Rasmi', { help: PRIVATE }),
        link('link', 'Havola', {
          pdf: true,
          help: 'Rasm qo‘yilgan bo‘lsa, rasm ochiladi va havola ishlatilmaydi.',
        }),
      ]),
    ],
  },
  {
    key: 'extra',
    label: 'Qo‘shimcha bo‘limlar',
    fields: [
      list(
        'sections',
        'Bo‘limlar',
        'bo‘lim',
        8,
        [
          line('title', 'Sarlavha', 80),
          paragraph('text', 'Matn', 600),
          list('cards', 'Kartalar', 'karta', 24, [
            line('title', 'Sarlavha', 80),
            paragraph('text', 'Matn', 400),
            image('image', 'Rasm'),
            link('link', 'Havola', { pdf: true }),
          ]),
        ],
        'Masalan, “O‘quvchilarim natijalari” yoki “Yutuqlar”. Aloqa qismidan oldin chiqadi.',
      ),
    ],
  },
  {
    key: 'contact',
    label: 'Aloqa',
    fields: [
      line('title', 'Sarlavha', 80),
      line('accent', 'Sarlavhaning rangli ikkinchi qatori', 50, {
        required: false,
      }),
      paragraph('text', 'Matn', 300),
      list('subjects', 'Xabar mavzulari', 'mavzu', 10, [
        line('text', 'Mavzu', 50),
      ]),
    ],
  },
  {
    key: 'seo',
    label: 'Google va ulashish (SEO)',
    fields: [
      line('title', 'Qidiruvdagi sarlavha', 70, {
        help: 'Ism, kasb va eng katta natija. 60 belgigacha bo‘lsa, Google uni kesmaydi.',
      }),
      paragraph('description', 'Qidiruvdagi tavsif', 170, {
        required: true,
        help: 'Sarlavha ostida chiqadi. Fan, shahar va natijalarni yozing.',
      }),
      image('image', 'Ulashish rasmi', {
        required: true,
        help: 'Havola Telegram yoki LinkedIn’da yuborilganda chiqadi. O‘lchami 1200×630. Ballaringiz o‘zgarsa, yangisini yuklang.',
      }),
      link('siteUrl', 'Sayt manzili', {
        help: 'Saytni internetga joylagach yozing, masalan https://example.uz. Bo‘sh bo‘lsa, ochilgan manzil olinadi.',
      }),
      text('google', 'Google tasdiqlash kodi', 250, {
        required: false,
        help: 'Google Search Console bergan “HTML tag”ni shu yerga qo‘ying.',
      }),
      text('yandex', 'Yandex tasdiqlash kodi', 250, {
        required: false,
        help: 'Yandex Webmaster bergan “Meta tag”ni shu yerga qo‘ying.',
      }),
    ],
  },
  {
    key: 'ui',
    label: 'Menyu va tugmalar',
    fields: [
      group('nav', 'Menyu', [
        line('about', 'Men haqimda', 20),
        line('subjects', 'Fanlar', 20),
        line('methods', 'Metodlar', 20),
        line('scores', 'Natijalar', 20),
        line('reviews', 'O‘quvchilar fikri', 20),
        line('education', 'Ta’lim', 20),
        line('experience', 'Tajriba', 20),
        line('certificates', 'Sertifikatlar', 20),
        line('contact', 'Aloqa', 20),
      ]),
      group('buttons', 'Tugmalar', [
        line('invite', 'Ishga taklif qilish', 35),
        line('downloadCv', 'Rezyumeni yuklab olish', 35),
        line('enlarge', 'Rasmni kattalashtirish', 35),
        line('open', 'Havolani ochish', 35),
        line('close', 'Yopish', 20),
      ]),
      group('form', 'Aloqa formasi', [
        line('name', 'Ism', 40),
        line('organization', 'Tashkilot', 40),
        line('contact', 'Aloqa', 40),
        line('subject', 'Mavzu', 40),
        line('text', 'Xabar', 40),
        line('send', 'Yuborish tugmasi', 35),
        line('sending', 'Yuborilayotganda', 35),
        line('sent', 'Yuborilganda', 200),
        line('failed', 'Yuborilmaganda', 200),
        line('tooMany', 'Ko‘p yuborilganda', 200),
        line('nameHint', 'Ism katagi ichidagi izoh', 40, { required: false }),
        line('organizationHint', 'Tashkilot katagi ichidagi izoh', 40, {
          required: false,
        }),
        line('contactHint', 'Aloqa katagi ichidagi izoh', 40, {
          required: false,
        }),
        line('textHint', 'Xabar katagi ichidagi izoh', 40, { required: false }),
      ]),
    ],
  },
];
