import type { Text } from './i18n'

/**
 * Saytdagi ma’lumotlar bazada turadi va /admin sahifasida tahrirlanadi.
 * Bu yerda faqat ularning turlari. Maydonlar ro‘yxati: backend/src/content/content.schema.ts
 */
export type Subject = {
  title: Text
  text: Text
  art: string
  image: string
  /** Quyidagilar fanning o‘z sahifasida chiqadi. */
  details: Text
  facts: { value: Text; label: Text }[]
  topics: { icon: string; title: Text; text: Text }[]
  /** O‘quvchi oxirida nima qila oladi. */
  result: Text
  /** Uzun matn: birinchi sahifada faqat ochilgan fanniki keladi, qolganini content-context keyin so‘raydi. */
  plan?: Plan
}

type Row = { text: Text }

/** Kunma-kun reja. Matnda `kod` shunday belgi ichida yoziladi. */
export type Plan = {
  weeks: { title: Text; goal: Text; days: Row[] }[]
  projectTitle: Text
  project: Row[]
  checkpoints: Row[]
}

export type Method = {
  title: Text
  text: Text
  art: string
  icon: string
  /** Quyidagilar metodning o‘z sahifasida chiqadi. */
  details: Text
  steps: { title: Text; text: Text }[]
  examples: { title: Text; text: Text }[]
  /** Shu metod o‘quvchiga nima beradi. */
  result: Text
}

type Certificate = { title: Text; text: Text; icon: string; image: string; link: string }
export type University = {
  name: Text
  status: Text
  current: boolean
  field: Text
  text: Text
  photo: string
  logo: string
  credit: { author: string; source: string; license: string; licenseUrl: string }
}
type OtherScore = { name: Text; score: string; max: string; text: Text; image: string; link: string }
/** Tasdiqlangan fikr. Rasmi, boshlanishi va natijasi bo‘lmasligi mumkin. */
export type Review = { name: string; about: Text; start: Text; result: Text; text: Text; image: string }
type ExtraSection = {
  title: Text
  text: Text
  cards: { title: Text; text: Text; image: string; link: string }[]
}

export type Content = {
  person: {
    name: string
    role: Text
    portrait: string
    face: string
    cv: string
    phone: string
    telegram: string
    email: string
    instagram: string
    linkedin: string
    github: string
    address: Text
    /** Bo‘sh bo‘lsa, manzil bosilmaydi. */
    map: string
  }
  hero: { title: Text; lead: Text; facts: { icon: string; text: Text }[] }
  about: { title: Text; text: Text; points: { text: Text }[]; noteTitle: Text; noteText: Text }
  subjects: { title: Text; text: Text; techTitle: Text; items: Subject[] }
  methods: { title: Text; text: Text; items: Method[] }
  scores: {
    sat: {
      score: number
      min: number
      max: number
      title: Text
      text: Text
      percentile: Text
      percentileText: Text
      image: string
      link: string
      button: Text
    }
    ielts: {
      score: number
      title: Text
      skills: { name: string; score: number }[]
      text: Text
      image: string
      button: Text
    }
    others: OtherScore[]
  }
  education: {
    title: Text
    languages: Text
    universities: University[]
    courses: { title: Text; place: Text; text: Text }[]
    photos: { image: string; caption: Text }[]
  }
  experience: {
    title: Text
    jobs: { role: Text; place: Text; when: Text; text: Text; link: string }[]
    cvTitle: Text
    cvText: Text
  }
  certificates: {
    title: Text
    cover: string
    coverTitle: Text
    coverText: Text
    /** Katta sertifikatni bergan markaz logosi. Bo‘sh bo‘lsa, chiqmaydi. */
    coverLogo: string
    /** Ro‘yxat ostidagi qo‘lyozma gap. */
    motto: Text
    items: Certificate[]
  }
  reviews: { title: Text; text: Text; items: Review[]; formTitle: Text; formText: Text }
  extra: { sections: ExtraSection[] }
  contact: { title: Text; accent: Text; text: Text; subjects: { text: Text }[] }
  seo: { title: Text; description: Text; image: string; siteUrl: string; google: string; yandex: string }
  ui: {
    nav: Record<'about' | 'subjects' | 'methods' | 'scores' | 'reviews' | 'education' | 'experience' | 'certificates' | 'contact', Text>
    buttons: Record<'invite' | 'downloadCv' | 'enlarge' | 'open' | 'close', Text>
    form: Record<
      | 'name'
      | 'organization'
      | 'contact'
      | 'subject'
      | 'text'
      | 'send'
      | 'sending'
      | 'sent'
      | 'failed'
      | 'tooMany'
      | 'nameHint'
      | 'organizationHint'
      | 'contactHint'
      | 'textHint',
      Text
    >
  }
}

/** Kattalashtirib ko‘rsatiladigan rasm. */
export type Picture = { src: string; title: string }
