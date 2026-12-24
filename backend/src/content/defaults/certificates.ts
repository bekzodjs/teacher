import { drive, SAT_LINK, t } from './text.js';

export const CERTIFICATES = {
  title: t(
    'Sertifikat va hujjatlarim',
    'Сертификаты и документы',
    'Certificates and documents',
  ),
  cover: '/images/sertifikatlar/najot-talim-sertifikati.webp',
  coverTitle: t(
    'Najot Ta’limda o‘qiganman',
    'Окончен курс в Najot Ta’lim',
    'I trained at Najot Ta’lim',
  ),
  coverText: t(
    'Najot Ta’lim markazining “Bootcamp Full Stack (NodeJS + VueJS)” kursini muvaffaqiyatli tamomlaganman. Sertifikat sanasi: 2024-yil 7-sentabr.',
    'Курс “Bootcamp Full Stack (NodeJS + VueJS)” в центре Najot Ta’lim успешно завершён. Дата сертификата: 7 сентября 2024 года.',
    'I completed the Bootcamp Full Stack (NodeJS + VueJS) course at the Najot Ta’lim centre. Certificate dated 7 September 2024.',
  ),
  coverLogo: '/images/logolar/najot-talim-belgisi.webp',
  motto: t(
    'Bilim muvaffaqiyat kalitidir!',
    'Знание – ключ к успеху!',
    'Knowledge is the key to success!',
  ),
  items: [
    {
      title: t('SAT Math: 790 / 800'),
      text: t(
        'Matematika bo‘limi, 2026-yil 2-may',
        'Раздел математики, 2 мая 2026 года',
        'Mathematics section, 2 May 2026',
      ),
      icon: 'medal',
      image: '',
      link: SAT_LINK,
    },
    {
      title: t('IELTS: 6.0'),
      text: t(
        'Academic, 2025-yil 7-sentabr',
        'Academic, 7 сентября 2025 года',
        'Academic, 7 September 2025',
      ),
      icon: 'globe',
      image: '/images/sertifikatlar/ielts-ballar.webp',
      link: '',
    },
    {
      title: t(
        'Malaka oshirish',
        'Повышение квалификации',
        'Professional development',
      ),
      text: t(
        'Toshkent viloyati pedagogik mahorat markazi',
        'Центр педагогического мастерства Ташкентской области',
        'Tashkent Region Pedagogical Skills Centre',
      ),
      icon: 'book',
      image: '',
      link: drive('1A7QlWyhJRxWMW2HhFR6tnGTD5uSItM8R'),
    },
    {
      title: t('Full-Stack Bootcamp (NodeJS + VueJS)'),
      text: t(
        'Najot Ta’lim, 2024-yil 7-sentabr',
        'Najot Ta’lim, 7 сентября 2024 года',
        'Najot Ta’lim, 7 September 2024',
      ),
      icon: 'code',
      image: '/images/sertifikatlar/najot-talim-sertifikati.webp',
      link: '',
    },
  ],
};
