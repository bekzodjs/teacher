import { ABOUT, HERO, PERSON } from './defaults/about.js';
import { CERTIFICATES } from './defaults/certificates.js';
import { EDUCATION, EXPERIENCE } from './defaults/education.js';
import { METHODS } from './defaults/methods.js';
import { REVIEWS } from './defaults/reviews.js';
import { SCORES } from './defaults/scores.js';
import { CONTACT, SEO, UI } from './defaults/site.js';
import { SUBJECTS } from './defaults/subjects.js';

/** Baza bo'sh bo'lganda saytga shu ma'lumotlar yoziladi. Keyin hammasi /admin da tahrirlanadi. */
export const DEFAULT_CONTENT: Record<string, Record<string, unknown>> = {
  person: PERSON,
  hero: HERO,
  about: ABOUT,
  subjects: SUBJECTS,
  methods: METHODS,
  scores: SCORES,
  reviews: REVIEWS,
  education: EDUCATION,
  experience: EXPERIENCE,
  certificates: CERTIFICATES,
  extra: { sections: [] },
  contact: CONTACT,
  seo: SEO,
  ui: UI,
};
