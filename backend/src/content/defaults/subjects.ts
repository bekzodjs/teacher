import { SUBJECT_PLANS } from '../plans/subject-plans.js';
import { BACKEND_SUBJECTS } from './subjects-backend.js';
import { SCHOOL_SUBJECTS } from './subjects-school.js';
import { TOOL_SUBJECTS } from './subjects-tools.js';
import { WEB_SUBJECTS } from './subjects-web.js';
import { t } from './text.js';

/** Kunma-kun rejalar matni uzun, shuning uchun plans/ papkasida turadi. */
const withPlans = <T extends { art: string }>(items: T[]) =>
  items.map((item) => ({ ...item, plan: SUBJECT_PLANS[item.art] }));

export const SUBJECTS = {
  title: t('Nimalarni o‘rgataman', 'Чему я учу', 'What I can teach'),
  text: t(
    'Maktab sinflari, o‘quv markazi guruhlari va imtihonga tayyorgarlik uchun.',
    'Для школьных классов, групп учебных центров и подготовки к экзаменам.',
    'For school classes, learning-centre groups and exam preparation.',
  ),
  techTitle: t(
    'Dasturlash texnologiyalari',
    'Технологии программирования',
    'Programming technologies',
  ),
  items: withPlans([
    ...SCHOOL_SUBJECTS,
    ...WEB_SUBJECTS,
    ...BACKEND_SUBJECTS,
    ...TOOL_SUBJECTS,
  ]),
};
