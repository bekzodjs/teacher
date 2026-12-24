import { SAT_LINK, t } from './text.js';

export const SCORES = {
  sat: {
    score: 790,
    min: 200,
    max: 800,
    title: t(
      'SAT Math: eng yuqori balldan atigi 10 ball kam',
      'SAT Math: всего 10 баллов до максимума',
      'SAT Math: just 10 points short of the maximum',
    ),
    text: t(
      'SAT oliygohga kirish uchun topshiriladigan xalqaro imtihon. Uning matematika bo‘limini imtihon topshirgan odam sifatida bilaman: savollar qanday tuzilgan, vaqt qayerda ketadi, xato qayerda qilinadi.',
      'SAT это международный экзамен для поступления в вуз. Я знаю его математический раздел изнутри: как построены вопросы, на что уходит время и где чаще всего ошибаются.',
      'The SAT is an international exam for university admission. I know its maths section from the test-taker’s side: how questions are built, where time goes and where people slip.',
    ),
    percentile: t('99-persentil', '99-й процентиль', '99th percentile'),
    percentileText: t(
      'Matematika ballim 12-sinf topshiruvchilarining 99 foizi bilan teng yoki ulardan yuqori. To‘rtala matematika yo‘nalishi ham eng yuqori oraliqda. Imtihon sanasi: 2026-yil 2-may.',
      'Мой балл по математике не ниже, чем у 99% сдающих из 12-х классов. Все четыре математических раздела в высшем диапазоне. Дата экзамена: 2 мая 2026 года.',
      'My maths score is level with or above 99% of 12th-grade test takers. All four maths domains are in the top band. Tested on 2 May 2026.',
    ),
    image: '/images/sertifikatlar/sat-matematika.webp',
    link: SAT_LINK,
    button: t(
      'SAT sertifikatini ko‘rish',
      'Посмотреть сертификат SAT',
      'See the SAT certificate',
    ),
  },
  ielts: {
    score: 6,
    title: t(
      'IELTS 6.0: ingliz tili ish quroli',
      'IELTS 6.0: английский для работы',
      'IELTS 6.0: English for work',
    ),
    skills: [
      { name: 'Listening', score: 6 },
      { name: 'Reading', score: 6 },
      { name: 'Writing', score: 6.5 },
      { name: 'Speaking', score: 5.5 },
    ],
    text: t(
      'IELTS shkalasida 6 ball “competent user”, CEFR bo‘yicha B2 daraja. Matematikadagi 790 bilan kuchli juftlik: SAT masalalari ingliz tilida yoziladi, men ularni o‘zbek yoki rus tilida tushuntirib beraman.',
      'По шкале IELTS 6 баллов означают “competent user”, уровень B2 по CEFR. Сильное сочетание с 790 по математике: задачи SAT написаны на английском, а я объясняю их на узбекском или русском.',
      'On the IELTS scale, band 6 is a “competent user”, CEFR level B2. A strong pair with 790 in maths: SAT problems are written in English, and I explain them in Uzbek or Russian.',
    ),
    image: '/images/sertifikatlar/ielts-ballar.webp',
    button: t(
      'IELTS natijasini ko‘rish',
      'Посмотреть результат IELTS',
      'See the IELTS results',
    ),
  },
  others: [],
};
