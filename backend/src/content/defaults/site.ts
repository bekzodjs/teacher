import { t } from './text.js';

/** Aloqa, qidiruv tizimlari uchun matnlar, menyu, tugma va forma yozuvlari. */
export const CONTACT = {
  title: t('O‘qituvchi kerakmi?', 'Нужен учитель?', 'Looking for a teacher?'),
  accent: t('Gaplashaylik', 'Давайте поговорим', 'Let’s talk'),
  text: t(
    'Bo‘sh ish o‘rni, suhbat yoki sinov darsi bo‘yicha qo‘ng‘iroq qiling yoki yozing.',
    'Звоните или пишите по поводу вакансии, собеседования или пробного урока.',
    'Call or write to me about a vacancy, an interview or a trial lesson.',
  ),
  subjects: [
    { text: t('Ishga taklif', 'Предложение работы', 'Job offer') },
    { text: t('Suhbatga chaqirish', 'Собеседование', 'Interview') },
    { text: t('Sinov darsi', 'Пробный урок', 'Trial lesson') },
    { text: t('Boshqa savol', 'Другой вопрос', 'Another question') },
  ],
};

export const SEO = {
  title: t(
    'Bekzod Toxtamuratov, matematika o‘qituvchisi, SAT Math 790',
    'Бекзод Тохтамуратов, учитель математики, SAT Math 790',
    'Bekzod Toxtamuratov, maths teacher, SAT Math 790',
  ),
  description: t(
    'Toshkentdagi matematika va informatika o‘qituvchisi. SAT Math 790/800, IELTS 6.0, maktabda 4 o‘quv yili tajriba. Rezyume, sertifikatlar va aloqa.',
    'Учитель математики и информатики в Ташкенте. SAT Math 790/800, IELTS 6.0, 4 учебных года опыта в школе. Резюме, сертификаты и контакты.',
    'Maths and informatics teacher in Tashkent. SAT Math 790/800, IELTS 6.0, 4 academic years of school experience. CV, certificates and contacts.',
  ),
  image: '/images/ulashish.jpg',
  siteUrl: '',
  google: '',
  yandex: '',
};

export const UI = {
  nav: {
    about: t('Men haqimda', 'Обо мне', 'About me'),
    subjects: t('Fanlar', 'Предметы', 'Subjects'),
    methods: t('Metodlar', 'Методы', 'Methods'),
    scores: t('Natijalar', 'Результаты', 'Scores'),
    reviews: t('Fikrlar', 'Отзывы', 'Reviews'),
    education: t('Ta’lim', 'Образование', 'Education'),
    experience: t('Tajriba', 'Опыт', 'Experience'),
    certificates: t('Sertifikatlar', 'Сертификаты', 'Certificates'),
    contact: t('Aloqa', 'Контакты', 'Contact'),
  },
  buttons: {
    invite: t(
      'Ishga taklif qilish',
      'Пригласить на работу',
      'Invite me to work',
    ),
    downloadCv: t('Rezyumeni yuklab olish', 'Скачать резюме', 'Download my CV'),
    enlarge: t('Kattalashtirib ko‘rish', 'Увеличить', 'Tap to enlarge'),
    open: t('Batafsil', 'Подробнее', 'See more'),
    close: t('Yopish', 'Закрыть', 'Close'),
  },
  form: {
    name: t('Ismingiz', 'Ваше имя', 'Your name'),
    organization: t(
      'Maktab yoki markaz',
      'Школа или центр',
      'School or centre',
    ),
    contact: t(
      'Telefon yoki Telegram',
      'Телефон или Telegram',
      'Your phone or Telegram',
    ),
    subject: t('Mavzu', 'Тема', 'Subject'),
    text: t('Xabar', 'Сообщение', 'Message'),
    send: t('Xabar yuborish', 'Отправить сообщение', 'Send message'),
    sending: t('Yuborilyapti…', 'Отправляется…', 'Sending…'),
    sent: t(
      'Xabaringiz yuborildi. Siz qoldirgan raqam yoki Telegram orqali javob beraman.',
      'Сообщение отправлено. Отвечу по телефону или в Telegram, которые вы указали.',
      'Your message is sent. I’ll reply to the phone or Telegram you left.',
    ),
    failed: t(
      'Xabar yuborilmadi. Uni Telegramda yuboring:',
      'Сообщение не отправлено. Отправьте его в Telegram:',
      'The message wasn’t sent. Send it in Telegram:',
    ),
    tooMany: t(
      'Ketma-ket ko‘p xabar yuborildi. Bir daqiqadan keyin urinib ko‘ring yoki Telegramda yozing:',
      'Слишком много сообщений подряд. Попробуйте через минуту или напишите в Telegram:',
      'Too many messages in a row. Try again in a minute or write in Telegram:',
    ),
    nameHint: t('Ismingizni yozing', 'Напишите имя', 'Enter your name'),
    organizationHint: t(
      'Maktab yoki markaz nomi',
      'Название школы',
      'School or centre name',
    ),
    contactHint: t(
      'Raqamingiz yoki @username',
      'Номер или @username',
      'Number or @username',
    ),
    textHint: t(
      'Xabaringizni yozing…',
      'Напишите сообщение…',
      'Write your message…',
    ),
  },
};
