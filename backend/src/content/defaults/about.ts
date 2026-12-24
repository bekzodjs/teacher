import { t } from './text.js';

/** Shaxsiy ma'lumotlar, bosh ekran va “Men haqimda”. */
export const PERSON = {
  name: 'Bekzod Toxtamuratov',
  role: t(
    'Matematika va informatika o‘qituvchisi',
    'Учитель математики и информатики',
    'Maths and informatics teacher',
  ),
  portrait: '/images/portret/portret.webp',
  face: '/images/portret/yuz.webp',
  cv: 'https://drive.google.com/uc?export=download&id=1R04Fx2x9fQ_ny529alIdFb5AX8LE5cJ6',
  phone: '+998 94 588 13 53',
  telegram: 'prog_r_ammer',
  email: 'bekzodtoxtamuratov03@gmail.com',
  instagram: 'apolon744',
  linkedin: 'developerbekzod',
  github: 'bekzodjs',
  address: t(
    'Toshkent, O‘zbekiston',
    'Ташкент, Узбекистан',
    'Tashkent, Uzbekistan',
  ),
  // Yunusobod 11-mavze. Uy raqami ataylab yo'q.
  map: 'https://www.google.com/maps/search/?api=1&query=Yunusabad-11%2C%20100037%2C%20Tashkent',
};

export const HERO = {
  title: t(
    'SAT Math’dan 790 ball olgan matematika o‘qituvchisi',
    'Учитель математики с результатом 790 по SAT Math',
    'A maths teacher who scored 790 on SAT Math',
  ),
  lead: t(
    'Men Bekzod Toxtamuratovman. Maktabda to‘rt o‘quv yili matematika va informatikadan dars berdim. Dasturlashni ham o‘rgataman. Shu tajribani maktabingiz yoki o‘quv markazingizga olib kelishga tayyorman.',
    'Меня зовут Бекзод Тохтамуратов. У меня четыре учебных года опыта преподавания математики и информатики в школе, веду и программирование. Этот опыт будет полезен вашей школе или учебному центру.',
    'I’m Bekzod Toxtamuratov. I taught mathematics and informatics at a school for four academic years, and I teach programming too. I’m ready to bring that experience to your school or learning centre.',
  ),
  facts: [
    {
      icon: 'school',
      text: t(
        'Maktabda 4 o‘quv yili',
        '4 учебных года в школе',
        '4 academic years at school',
      ),
    },
    { icon: 'globe', text: t('IELTS 6.0') },
    { icon: 'pin', text: t('Toshkent', 'Ташкент', 'Tashkent') },
  ],
};

export const ABOUT = {
  title: t(
    'Natija bilan ishlaydigan o‘qituvchi',
    'Учитель, который работает на результат',
    'A teacher who works by results',
  ),
  text: t(
    'O‘quvchilarimni oliygohga tayyorlayman, o‘z bilimimni ham imtihonlarda sinab ko‘raman. Dasturlashdan ham dars beraman, shuning uchun informatika darslarim amaliyotga tayanadi.',
    'Готовлю учеников к поступлению в вуз и проверяю собственные знания на экзаменах. Преподаю и программирование, поэтому на уроках информатики опираюсь на практику.',
    'I prepare my students for university and test myself with the same kind of exams. I teach programming as well, so my informatics lessons are built on practice.',
  ),
  points: [
    {
      text: t(
        'Matematikadan tayyorlagan bir qancha o‘quvchilarim oliygohga kirdi',
        'Несколько моих учеников поступили в вуз после подготовки по математике',
        'Several students I prepared in maths entered university',
      ),
    },
    {
      text: t(
        'O‘zbekiston Milliy universiteti bitiruvchisi, hozir TATUda grant asosida o‘qiyapman',
        'Выпускник Национального университета Узбекистана, сейчас учусь в ТУИТ на гранте',
        'Graduate of the National University of Uzbekistan, now on a grant at TUIT',
      ),
    },
    {
      text: t(
        'Pedagoglar uchun malaka oshirish kursini tamomlaganman',
        'Есть повышение квалификации для педагогов',
        'Completed a professional development course for teachers',
      ),
    },
  ],
  noteTitle: t(
    'Rus tilida ham dars o‘taman',
    'Веду уроки и на русском языке',
    'I teach in Russian too',
  ),
  noteText: t(
    'Darslarni o‘zbek va rus tillarida olib boraman. Rus sinflari va guruhlariga ham o‘qituvchi kerak bo‘lsa, yozing.',
    'Преподаю на узбекском и русском языках. Если нужен учитель для русских классов и групп, напишите.',
    'I give lessons in Uzbek and Russian. If you need a teacher for Russian-language classes or groups, get in touch.',
  ),
};
