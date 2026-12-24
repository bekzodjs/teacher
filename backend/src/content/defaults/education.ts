import { drive, t } from './text.js';

/** Ta'lim va ish tajribasi. */
export const EDUCATION = {
  title: t(
    'Milliy universitet bitiruvchisi, hozir TATU grant talabasi',
    'Выпускник Национального университета, сейчас студент ТУИТ на гранте',
    'Graduate of the National University, now a grant student at TUIT',
  ),
  languages: t(
    'o‘zbek (ona tilim), ingliz (IELTS 6.0), rus (o‘rta)',
    'узбекский (родной), английский (IELTS 6.0), русский (средний)',
    'Uzbek (native), English (IELTS 6.0), Russian (intermediate)',
  ),
  universities: [
    {
      name: t(
        'Mirzo Ulug‘bek nomidagi O‘zbekiston Milliy universiteti',
        'Национальный университет Узбекистана имени Мирзо Улугбека',
        'National University of Uzbekistan named after Mirzo Ulugbek',
      ),
      status: t(
        'Bitirganman, 2019–2023',
        'Диплом получен, 2019–2023',
        'Graduated, 2019 to 2023',
      ),
      current: false,
      field: t(
        'Amaliy matematika va informatika.',
        'Прикладная математика и информатика.',
        'Applied mathematics and informatics.',
      ),
      text: t(
        'Mamlakatning eng nufuzli universitetlaridan biri. Dars beradigan matematika va informatikam poydevori shu yerda qo‘yilgan.',
        'Один из самых престижных университетов страны. Здесь заложена основа математики и информатики, которым я учу.',
        'One of the most respected universities in the country. This is where the maths and informatics I teach come from.',
      ),
      photo: '/images/talim/milliy-universitet.webp',
      logo: '/images/logolar/milliy-logo.webp',
      // Litsenziya muallifni ko'rsatishni talab qiladi.
      credit: {
        author: 'MinaUktamova',
        source:
          'https://commons.wikimedia.org/wiki/File:National_University_of_Uzbekistan.jpg',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      },
    },
    {
      name: t(
        'Muhammad al-Xorazmiy nomidagi Toshkent axborot texnologiyalari universiteti',
        'Ташкентский университет информационных технологий имени Мухаммада аль-Хорезми',
        'Tashkent University of Information Technologies named after Muhammad al-Khwarizmi',
      ),
      status: t(
        'Hozir grant asosida o‘qiyapman',
        'Сейчас учусь на гранте',
        'Studying now on a grant',
      ),
      current: true,
      field: t(
        'Kompyuter injiniringi.',
        'Компьютерный инжиниринг.',
        'Computer engineering.',
      ),
      text: t(
        'Zamonaviy texnologiyalar bo‘yicha o‘rganganlarimni informatika darslariga olib kiraman.',
        'Знания о современных технологиях переношу на уроки информатики.',
        'I bring what I learn about modern technology into my informatics lessons.',
      ),
      photo: '/images/talim/tatu-bino.webp',
      logo: '/images/logolar/tatu-logo.webp',
      credit: { author: '', source: '', license: '', licenseUrl: '' },
    },
  ],
  courses: [
    {
      title: t(
        'Pedagoglar uchun malaka oshirish kursi',
        'Курс повышения квалификации для педагогов',
        'Professional development course for teachers',
      ),
      place: t(
        'Toshkent viloyati pedagogik mahorat markazi',
        'Центр педагогического мастерства Ташкентской области',
        'Tashkent Region Pedagogical Skills Centre',
      ),
      text: t(
        'Maktabda ishlagan yillarimda o‘qidim va sertifikat oldim.',
        'Пройден за годы работы в школе, есть сертификат.',
        'Completed while I was teaching at school, with a certificate.',
      ),
    },
    {
      title: t(
        'Full-Stack dasturlash kursi (NodeJS + VueJS)',
        'Курс Full-Stack разработки (NodeJS + VueJS)',
        'Full-Stack programming course (NodeJS + VueJS)',
      ),
      place: t(
        'Najot Ta’lim o‘quv markazi',
        'Учебный центр Najot Ta’lim',
        'Najot Ta’lim learning centre',
      ),
      text: t(
        'Sertifikat sanasi: 2024-yil 7-sentabr.',
        'Дата сертификата: 7 сентября 2024 года.',
        'Certificate dated 7 September 2024.',
      ),
    },
  ],
  photos: [
    {
      image: '/images/talim/pedagogik-markaz.webp',
      caption: t(
        'Toshkent viloyati pedagogik mahorat markazi',
        'Центр педагогического мастерства Ташкентской области',
        'Tashkent Region Pedagogical Skills Centre',
      ),
    },
    {
      image: '/images/talim/najot-talim-markazi.webp',
      caption: t(
        'Najot Ta’lim o‘quv markazi binosi',
        'Здание учебного центра Najot Ta’lim',
        'The Najot Ta’lim learning centre building',
      ),
    },
    {
      image: '/images/talim/bitiruv-marosimi.webp',
      caption: t(
        'Najot Ta’lim bitiruv marosimi',
        'Выпускная церемония Najot Ta’lim',
        'Najot Ta’lim graduation ceremony',
      ),
    },
  ],
};

export const EXPERIENCE = {
  title: t('Ish tajribam', 'Опыт работы', 'Work experience'),
  jobs: [
    {
      role: t(
        'Matematika va informatika o‘qituvchisi',
        'Учитель математики и информатики',
        'Mathematics and informatics teacher',
      ),
      place: t(
        '21-sonli umumiy o‘rta ta’lim maktabi',
        'Общеобразовательная школа № 21',
        'General secondary school No. 21',
      ),
      when: t(
        '2022-yil sentabr – 2026-yil iyun',
        'сентябрь 2022 – июнь 2026',
        'September 2022 to June 2026',
      ),
      text: t(
        'To‘rt o‘quv yili davomida ikkala fandan dars berdim. Matematikadan tayyorlagan bir qancha o‘quvchilarim oliy o‘quv yurtlariga kirdi.',
        'Четыре учебных года преподавания обоих предметов. Несколько учеников после подготовки по математике поступили в вузы.',
        'Taught both subjects for four academic years. Several students I prepared in maths entered university.',
      ),
      link: drive('1Pd343a3rV2LcksUX5Wpw1sYu7OehV-Dn'),
    },
    {
      role: t(
        'Matematika o‘qituvchisi',
        'Учитель математики',
        'Mathematics teacher',
      ),
      place: t(
        '“Kelajak” o‘quv markazi',
        'Учебный центр “Kelajak”',
        'Kelajak learning centre',
      ),
      when: t('1 yildan ortiq', 'Более 1 года', 'More than 1 year'),
      text: t(
        'O‘quvchilarni matematikadan chuqurlashtirilgan dasturda o‘qitdim.',
        'Преподавание математики по углублённой программе.',
        'Taught mathematics on an advanced programme.',
      ),
      link: '',
    },
    {
      role: t(
        'Matematika o‘qituvchisi',
        'Учитель математики',
        'Mathematics teacher',
      ),
      place: t(
        '“EduWay” o‘quv markazi',
        'Учебный центр “EduWay”',
        'EduWay learning centre',
      ),
      when: t('6 oy', '6 месяцев', '6 months'),
      text: t(
        'Turli darajadagi guruhlarda matematika darslarini olib bordim.',
        'Уроки математики в группах разного уровня.',
        'Ran maths lessons for groups at different levels.',
      ),
      link: '',
    },
  ],
  cvTitle: t(
    'To‘liq rezyumem bir sahifada',
    'Полное резюме на одной странице',
    'My full CV on one page',
  ),
  cvText: t(
    'PDF shaklida, chop etish yoki rahbaringizga yuborish uchun tayyor.',
    'В формате PDF, готово к печати или отправке вашему руководителю.',
    'PDF, ready to print or forward to your director.',
  ),
};
