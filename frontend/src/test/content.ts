import type { Content, Plan } from '../content'
import type { Text } from '../i18n'

/** Uch tildagi matn: "Salom", "Salom (ru)", "Salom (en)". */
export const text = (uz: string): Text => ({ uz, ru: `${uz} (ru)`, en: `${uz} (en)` })
export const empty: Text = { uz: '', ru: '', en: '' }

const noPlan: Plan = { weeks: [], projectTitle: empty, project: [], checkpoints: [] }

/** Testlar uchun kichik, lekin to‘liq sayt ma’lumoti. Har chaqiruvda yangi nusxa. */
export const makeContent = (): Content => ({
  person: {
    name: 'Ali Valiyev',
    role: text('O‘qituvchi'),
    portrait: '/images/portret.webp',
    face: '/images/yuz.jpg',
    cv: 'https://example.uz/cv.pdf',
    phone: '+998 90 123 45 67',
    telegram: 'ali_test',
    email: 'ali@example.uz',
    instagram: 'ali.rasm',
    linkedin: 'ali-in',
    github: 'ali-git',
    address: text('Toshkent'),
    map: 'https://xarita.uz/yunusobod',
  },
  hero: {
    title: text('Bosh sarlavha'),
    lead: text('Tanishtiruv'),
    facts: [{ icon: 'globe', text: text('Bitta fakt') }],
  },
  about: {
    title: text('Haqimda'),
    text: text('Haqimda matn'),
    points: [{ text: text('Yutuq') }],
    noteTitle: text('Rus tilida ham'),
    noteText: text('Ikki tilda'),
  },
  subjects: {
    title: text('Fanlarim'),
    text: text('Fanlar matni'),
    techTitle: text('Texnologiyalar'),
    items: [
      {
        title: text('Matematika'),
        text: text('Izoh'),
        art: 'maths',
        image: '',
        details: text('Batafsil matn'),
        facts: [{ value: text('790/800'), label: text('SAT ballim') }],
        topics: [{ icon: 'calc', title: text('Algebra'), text: text('Tenglamalar') }],
        result: text('Masala yecha oladi'),
        plan: {
          weeks: [
            { title: text('Sonlar'), goal: text('Hisoblash'), days: [{ text: { uz: 'Kasrlar', ru: 'Дроби', en: '' } }, { text: text('`a + b`') }] },
            { title: text('Tenglamalar'), goal: empty, days: [{ text: { uz: 'Chiziqli', ru: '', en: '' } }] },
          ],
          projectTitle: text('Yakuniy test'),
          project: [{ text: text('Xatolar tahlili') }],
          checkpoints: [{ text: { uz: 'Kasrlar', ru: 'Дроби', en: '' } }, { text: { uz: 'Tenglama', ru: 'Уравнение', en: '' } }],
        },
      },
      { title: text('Fizika'), text: text('Izoh'), art: 'maths', image: '/uploads/fizika.webp', details: empty, facts: [], topics: [], result: empty, plan: noPlan },
    ],
  },
  methods: {
    title: text('Metodlarim'),
    text: text('Metodlar matni'),
    items: [
      {
        title: text('Klaster'),
        text: text('Bilimlarni bog‘lash'),
        art: 'cluster',
        icon: 'branch',
        details: text('Klaster haqida'),
        steps: [{ title: text('Markaz'), text: text('Mavzu nomi yoziladi') }],
        examples: [{ title: text('Matematikada'), text: text('Uchburchak klasteri') }],
        result: text('Yaxlit bilim'),
      },
      { title: text('Munozara'), text: text('Fikr almashish'), art: 'own', icon: 'users', details: empty, steps: [], examples: [], result: empty },
    ],
  },
  scores: {
    sat: {
      score: 650,
      min: 200,
      max: 800,
      title: text('SAT natija'),
      text: text('SAT matn'),
      percentile: text('75-persentil'),
      percentileText: text('Persentil izohi'),
      image: '/images/sat.webp',
      link: 'https://example.uz/sat',
      button: text('SAT sertifikati'),
    },
    ielts: {
      score: 6,
      title: text('IELTS natija'),
      skills: [{ name: 'Writing', score: 6.5 }],
      text: text('IELTS matn'),
      image: '/images/ielts.webp',
      button: text('IELTS hujjati'),
    },
    others: [],
  },
  education: {
    title: text('Ta’limim'),
    languages: text('o‘zbek, ingliz'),
    universities: [
      {
        name: text('Milliy universitet'),
        status: text('Bitirgan'),
        current: false,
        field: text('Matematika yo‘nalishi'),
        text: text('Universitet matni'),
        photo: '/images/bino.jpg',
        logo: '/images/logo.png',
        credit: {
          author: 'Muallif',
          source: 'https://example.uz/rasm',
          license: 'CC BY',
          licenseUrl: 'https://example.uz/litsenziya',
        },
      },
      {
        name: text('Texnologiya universiteti'),
        status: text('O‘qiyapman'),
        current: true,
        field: empty,
        text: empty,
        photo: '',
        logo: '',
        credit: { author: '', source: '', license: '', licenseUrl: '' },
      },
    ],
    courses: [{ title: text('Malaka kursi'), place: text('Mahorat markazi'), text: text('Kurs izohi') }],
    photos: [{ image: '/images/surat.webp', caption: text('Marosim') }],
  },
  experience: {
    title: text('Tajribam'),
    jobs: [{ role: text('Ustoz'), place: text('21-maktab'), when: text('2022'), text: text('Dars berdim'), link: 'https://example.uz/ish' }],
    cvTitle: text('Rezyumem'),
    cvText: text('Rezyume matni'),
  },
  certificates: {
    title: text('Hujjatlarim'),
    cover: '/images/sertifikat.webp',
    coverTitle: text('Kursni tugatganman'),
    coverText: text('Kurs haqida'),
    coverLogo: '/images/markaz.png',
    motto: text('Bilim kuch'),
    items: [
      { title: text('Rasmli'), text: text('2024'), icon: 'medal', image: '/images/a.webp', link: '' },
      { title: text('Havolali'), text: text('2025'), icon: 'book', image: '', link: 'https://example.uz/b' },
    ],
  },
  extra: { sections: [] },
  contact: {
    title: text('Bog‘lanish'),
    text: text('Yozing'),
    subjects: [{ text: text('Ishga taklif') }, { text: text('Savol') }],
  },
  seo: {
    title: text('Ali Valiyev, o‘qituvchi'),
    description: text('Tavsif'),
    image: '/images/ulashish.jpg',
    siteUrl: '',
    google: '',
    yandex: '',
  },
  ui: {
    nav: {
      about: text('Men'),
      subjects: text('Fanlar'),
      methods: text('Metodlar'),
      scores: text('Natijalar'),
      education: text('Ta’lim'),
      experience: text('Tajriba'),
      certificates: text('Sertifikatlar'),
      contact: text('Aloqa'),
    },
    buttons: {
      invite: text('Taklif qilish'),
      downloadCv: text('Rezyumeni olish'),
      enlarge: text('Kattalashtirish'),
      open: text('Havolani ochish'),
      close: text('Yopish'),
    },
    form: {
      name: text('Ism'),
      organization: text('Tashkilot'),
      contact: text('Telefon'),
      subject: text('Mavzu'),
      text: text('Xabar'),
      send: text('Yuborish'),
      sending: text('Yuborilyapti'),
      sent: text('Yuborildi'),
      failed: text('Yuborilmadi'),
      tooMany: text('Juda ko‘p'),
    },
  },
})
