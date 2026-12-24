import { DEFAULT_CONTENT } from './default-content.js';
const NO_PLAN = {
    weeks: [],
    projectTitle: { uz: '', ru: '', en: '' },
    project: [],
    checkpoints: [],
};
const isTextPlan = (plan) => !Array.isArray(plan.project);
function splitTextPlan({ weeks, project, checkpoints }) {
    const rows = ({ uz, ru, en }) => {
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
function upgradePlans(data) {
    const saved = (data.items ?? []);
    if (saved.every((item) => 'plan' in item && !isTextPlan(item.plan)))
        return data;
    const items = saved.map((item) => {
        if ('plan' in item)
            return isTextPlan(item.plan)
                ? { ...item, plan: splitTextPlan(item.plan) }
                : item;
        const known = DEFAULT_CONTENT.subjects.items.find(({ title }) => title.uz === item.title.uz);
        return {
            ...item,
            facts: (item.facts ?? []).filter(({ value, label }) => !(value.uz === '6' && label.uz === 'mavzu')),
            plan: known?.plan ?? NO_PLAN,
        };
    });
    return { ...data, items };
}
export const hasOldSubjects = ({ items = [] }) => items.length > 0 &&
    !items.some((item) => 'details' in item);
function upgradeSubjects(data) {
    const saved = (data.items ?? []);
    if (!hasOldSubjects(data))
        return data;
    const defaults = DEFAULT_CONTENT.subjects.items;
    const sameTitle = (list, { title }) => list.find((item) => item.title.uz === title.uz);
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
const FIRST_SUBJECTS = ['Matematika', 'SAT Math', 'Informatika'];
export function addVue(data) {
    const saved = (data.items ?? []);
    const indexOf = (name) => saved.findIndex(({ title }) => title.uz === name);
    const items = [...saved];
    const vue = DEFAULT_CONTENT.subjects.items.find(({ title }) => title.uz === 'Vue.js');
    if (saved.length && saved.length < 30 && indexOf('Vue.js') < 0)
        items.splice(indexOf('React.js') + 1 || items.length, 0, vue);
    const first = FIRST_SUBJECTS.flatMap((name) => saved[indexOf(name)] ?? []);
    return {
        ...data,
        items: [...first, ...items.filter((item) => !first.includes(item))],
    };
}
function upgradeUi(data) {
    let result = data;
    for (const name of ['nav', 'form']) {
        const saved = data[name];
        const missing = Object.entries(DEFAULT_CONTENT.ui[name]).filter(([key]) => saved && !(key in saved));
        if (missing.length)
            result = {
                ...result,
                [name]: { ...saved, ...Object.fromEntries(missing) },
            };
    }
    return result;
}
function upgradeContact(data) {
    if (data.accent)
        return data;
    const title = {};
    const accent = {};
    for (const [lang, text] of Object.entries(data.title)) {
        const [, first, rest] = /^(.*?\?)\s+(.+)$/s.exec(text) ?? [];
        title[lang] = first ?? text;
        accent[lang] = rest ?? '';
    }
    return { ...data, title, accent };
}
export function moveOutOfCertificates(all) {
    const { cvTitle, cvText, photos, ...certificates } = all.certificates;
    if (photos === undefined)
        return all;
    const items = certificates.items;
    const document = items.find(({ title }) => title.uz === '21-maktabdagi ish');
    let jobs = all.experience.jobs.map((job) => ({
        ...job,
        link: job.link ?? '',
    }));
    const school = jobs.find(({ place }) => place.uz.startsWith('21-'));
    const moves = document && school;
    if (moves)
        jobs = jobs.map((job) => job === school ? { ...job, link: document.link } : job);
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
const OLD_TATU = '/images/tatu.jpg';
const OLD_NAJOT = '/images/najot-talim-bino.jpg';
function upgradeEducation(data) {
    const { photos: known, universities: defaults } = DEFAULT_CONTENT.education;
    const universities = (data.universities ?? []);
    const photos = (data.photos ?? []);
    const hasOldTatu = universities.some((item) => item.photo === OLD_TATU);
    if (!hasOldTatu && !photos.some(({ image }) => image === OLD_NAJOT))
        return data;
    const { photo, credit } = defaults[1];
    const buildings = known.slice(0, 2);
    return {
        ...data,
        universities: universities.map((item) => item.photo === OLD_TATU ? { ...item, photo, credit } : item),
        photos: [
            ...buildings,
            ...photos.filter(({ image }) => image !== OLD_NAJOT),
        ],
    };
}
const MOVED_IMAGES = {
    '/images/najot-talim-sertifikat.jpg': '/images/sertifikatlar/najot-talim-sertifikati.webp',
    '/images/portret.webp': '/images/portret/portret.webp',
    '/images/yuz.jpg': '/images/portret/yuz.webp',
    '/images/milliy-universitet.jpg': '/images/talim/milliy-universitet.webp',
    '/images/tatu-bino.jpg': '/images/talim/tatu-bino.webp',
    '/images/pedagogik-markaz.jpg': '/images/talim/pedagogik-markaz.webp',
    '/images/najot-talim-markazi.jpg': '/images/talim/najot-talim-markazi.webp',
    '/images/bitiruv-marosimi.jpg': '/images/talim/bitiruv-marosimi.webp',
    '/images/najot-talim-sertifikati.jpg': '/images/sertifikatlar/najot-talim-sertifikati.webp',
    '/images/sat-matematika.png': '/images/sertifikatlar/sat-matematika.webp',
    '/images/ielts-ballar.png': '/images/sertifikatlar/ielts-ballar.webp',
    '/images/milliy-logo.jpg': '/images/logolar/milliy-logo.webp',
    '/images/tatu-logo.jpg': '/images/logolar/tatu-logo.webp',
    '/images/logolar/najot-talim-logo.webp': '/images/logolar/najot-talim-belgisi.webp',
    '/images/najot-talim-logo.png': '/images/logolar/najot-talim-belgisi.webp',
};
function moveImages(value) {
    if (typeof value === 'string')
        return MOVED_IMAGES[value] ?? value;
    if (typeof value !== 'object' || value === null)
        return value;
    const entries = Object.entries(value);
    const moved = entries.map(([key, item]) => [key, moveImages(item)]);
    if (entries.every(([, item], index) => item === moved[index][1]))
        return value;
    return Array.isArray(value)
        ? moved.map(([, item]) => item)
        : Object.fromEntries(moved);
}
export function upgradeSection(key, data) {
    return moveImages(upgradeFields(key, data));
}
function upgradeFields(key, data) {
    if (key === 'subjects')
        return upgradePlans(upgradeSubjects(data));
    if (key === 'ui')
        return upgradeUi(data);
    if (key === 'contact')
        return upgradeContact(data);
    if (key === 'education')
        return upgradeEducation(data);
    if (key === 'experience')
        return {
            ...data,
            jobs: data.jobs.map((job) => ({ link: '', ...job })),
        };
    return data;
}
const OLD_TEXTS = [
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
export function upgradeTexts(key, data) {
    const result = structuredClone(data);
    for (const [section, path, uz] of OLD_TEXTS) {
        if (section !== key)
            continue;
        const last = path.at(-1);
        const parentIn = (from) => path.slice(0, -1).reduce((part, name) => part[name], from);
        const parent = parentIn(result);
        if (parent[last].uz === uz)
            parent[last] = parentIn(DEFAULT_CONTENT[key])[last];
    }
    return result;
}
//# sourceMappingURL=upgrade-content.js.map