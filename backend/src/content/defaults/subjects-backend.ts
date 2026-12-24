import { t } from './text.js';

/** Node.js dan Docker gacha. */
export const BACKEND_SUBJECTS = [
  {
    title: t('Node.js'),
    text: t(
      'Saytning orqa tomoni: server, API va baza',
      'Серверная часть сайта: сервер, API и база',
      'Behind the site: server, API and database',
    ),
    art: 'node',
    image: '',
    details: t(
      'JavaScript’ni serverda ishlatish. O‘quvchi saytning orqa tomonini yozadi: so‘rovni qabul qiladi, ma’lumotni tekshiradi va bazaga saqlaydi. Najot Ta’lim’dagi Full-Stack Bootcamp yo‘nalishimning bir qismi.',
      'JavaScript на сервере. Ученик пишет серверную часть сайта: принимает запрос, проверяет данные и сохраняет их в базу. Часть моей программы Full-Stack Bootcamp в Najot Ta’lim.',
      'JavaScript on the server. Students write the back end of a site: take a request, check the data and save it to a database. Part of my Full-Stack bootcamp at Najot Ta’lim.',
    ),
    facts: [
      {
        value: t(
          'JavaScript’dan keyin',
          'После JavaScript',
          'After JavaScript',
        ),
        label: t('boshlanadi', 'можно начинать', 'when to start'),
      },
      {
        value: t('UZ / RU'),
        label: t('dars tili', 'язык занятий', 'teaching languages'),
      },
    ],
    topics: [
      {
        icon: 'server',
        title: t('Server va API', 'Сервер и API', 'Server and API'),
        text: t(
          'HTTP so‘rovlar, REST, javob qaytarish',
          'HTTP-запросы, REST, ответы сервера',
          'HTTP requests, REST, sending responses',
        ),
      },
      {
        icon: 'table',
        title: t('Ma’lumotlar bazasi', 'База данных', 'Databases'),
        text: t(
          'Jadval tuzish, SQL, ma’lumot qo‘shish va qidirish',
          'Создание таблиц, SQL, добавление и поиск данных',
          'Designing tables, SQL, adding and finding data',
        ),
      },
      {
        icon: 'lock',
        title: t(
          'Kirish va xavfsizlik',
          'Вход и безопасность',
          'Login and security',
        ),
        text: t(
          'Login, parolni xavfsiz saqlash, ma’lumotni tekshirish',
          'Вход, безопасное хранение пароля, проверка данных',
          'Login, storing passwords safely, checking input',
        ),
      },
      {
        icon: 'layers',
        title: t('NestJS'),
        text: t(
          'Katta loyihani tartibli tuzish. Shu saytning serveri ham NestJS’da',
          'Порядок в большом проекте. Сервер этого сайта тоже на NestJS',
          'Keeping a large project tidy. This site’s server runs on NestJS too',
        ),
      },
      {
        icon: 'box',
        title: t('Fayl va paketlar', 'Файлы и пакеты', 'Files and packages'),
        text: t(
          'npm, modullar, fayl o‘qish va yozish',
          'npm, модули, чтение и запись файлов',
          'npm, modules, reading and writing files',
        ),
      },
      {
        icon: 'send',
        title: t('Telegram bot', 'Telegram-бот', 'Telegram bot'),
        text: t(
          'Buyruqlarga javob beradigan botni noldan yozish',
          'Бот, отвечающий на команды, с нуля',
          'Writing a bot that answers commands from scratch',
        ),
      },
    ],
    result: t(
      'O‘quvchida bazaga ulangan ishlaydigan API yoki Telegram bot bo‘ladi.',
      'У ученика есть рабочий API с базой данных или Telegram-бот.',
      'The student has a working API with a database, or a Telegram bot.',
    ),
  },
  {
    title: t('NestJS'),
    text: t(
      'Katta server loyihasini tartibli tuzish',
      'Порядок в большом серверном проекте',
      'Keeping a large server project tidy',
    ),
    art: 'nestjs',
    image: '',
    details: t(
      'Node.js ustidagi, TypeScript’da yoziladigan freymvork. Kod modul, controller va service’larga bo‘linadi, shuning uchun jamoada ishlash oson. Shu saytning serveri ham NestJS’da yozilgan.',
      'Фреймворк поверх Node.js, код пишется на TypeScript. Проект делится на модули, контроллеры и сервисы, поэтому в команде работать легко. Сервер этого сайта тоже написан на NestJS.',
      'A framework on top of Node.js, written in TypeScript. Code is split into modules, controllers and services, which makes teamwork easy. The server of this site is written in NestJS too.',
    ),
    facts: [
      {
        value: t('Node.js’dan keyin', 'После Node.js', 'After Node.js'),
        label: t('boshlanadi', 'можно начинать', 'when to start'),
      },
      {
        value: t('UZ / RU'),
        label: t('dars tili', 'язык занятий', 'teaching languages'),
      },
    ],
    topics: [
      {
        icon: 'layers',
        title: t(
          'Modul, controller, service',
          'Модуль, контроллер, сервис',
          'Module, controller, service',
        ),
        text: t(
          'Har bir qismning o‘z vazifasi',
          'У каждой части своя задача',
          'Each part has its own job',
        ),
      },
      {
        icon: 'check',
        title: t('Tekshiruv', 'Проверка данных', 'Validation'),
        text: t(
          'DTO bilan noto‘g‘ri ma’lumotni to‘xtatish',
          'Как DTO останавливает неверные данные',
          'Stopping wrong data with DTOs',
        ),
      },
      {
        icon: 'lock',
        title: t('Kirish huquqi', 'Права доступа', 'Access control'),
        text: t(
          'Guard, login va himoyalangan manzillar',
          'Guard, вход и защищённые адреса',
          'Guards, login and protected routes',
        ),
      },
      {
        icon: 'target',
        title: t('Test yozish', 'Тестирование', 'Testing'),
        text: t(
          'Unit va e2e testlar bilan ishonchli kod',
          'Надёжный код с unit- и e2e-тестами',
          'Reliable code with unit and e2e tests',
        ),
      },
      {
        icon: 'table',
        title: t('Bazaga ulash', 'Подключение базы', 'Connecting a database'),
        text: t(
          'TypeORM yoki Prisma bilan jadvallar va so‘rovlar',
          'Таблицы и запросы через TypeORM или Prisma',
          'Tables and queries with TypeORM or Prisma',
        ),
      },
      {
        icon: 'book',
        title: t('API hujjati', 'Документация API', 'API documentation'),
        text: t(
          'Swagger bilan boshqalar tushunadigan API yozish',
          'Понятный другим API со Swagger',
          'An API others can understand, with Swagger',
        ),
      },
    ],
    result: t(
      'O‘quvchi login, tekshiruv va testlari bor server loyihasini tartibli tuza oladi.',
      'Ученик строит аккуратный серверный проект с входом, проверкой данных и тестами.',
      'The student can build a tidy server project with login, validation and tests.',
    ),
  },
  {
    title: t('Express.js'),
    text: t(
      'Node.js’da birinchi server va API',
      'Первый сервер и API на Node.js',
      'A first server and API in Node.js',
    ),
    art: 'express',
    image: '',
    details: t(
      'Bir necha qator kod bilan ishlaydigan server yoziladi. So‘rov qanday kelishi va javob qanday ketishini tushunish uchun eng qulay boshlanish. Undan keyin NestJS’ga o‘tish oson.',
      'Рабочий сервер пишется в несколько строк. Это самое удобное начало, чтобы понять, как приходит запрос и уходит ответ. После него легко перейти на NestJS.',
      'A working server takes a few lines of code. It is the easiest way to see how a request arrives and a response leaves. Moving on to NestJS is simple afterwards.',
    ),
    facts: [
      {
        value: t('Node.js’dan keyin', 'После Node.js', 'After Node.js'),
        label: t('boshlanadi', 'можно начинать', 'when to start'),
      },
      {
        value: t('UZ / RU'),
        label: t('dars tili', 'язык занятий', 'teaching languages'),
      },
    ],
    topics: [
      {
        icon: 'link',
        title: t('Manzillar (routing)', 'Маршруты', 'Routing'),
        text: t(
          'GET, POST, PUT, DELETE va manzildagi qiymatlar',
          'GET, POST, PUT, DELETE и параметры в адресе',
          'GET, POST, PUT, DELETE and values in the address',
        ),
      },
      {
        icon: 'layers',
        title: t('Middleware'),
        text: t(
          'So‘rov javobgacha o‘tadigan bosqichlar',
          'Этапы, которые запрос проходит до ответа',
          'The steps a request passes before the response',
        ),
      },
      {
        icon: 'server',
        title: t('REST API'),
        text: t(
          'JSON qaytaradigan server yozish',
          'Сервер, который отвечает в JSON',
          'Writing a server that answers in JSON',
        ),
      },
      {
        icon: 'bug',
        title: t(
          'Xatolar bilan ishlash',
          'Обработка ошибок',
          'Handling errors',
        ),
        text: t(
          'To‘g‘ri kod va tushunarli xabar qaytarish',
          'Верный код ответа и понятное сообщение',
          'The right status code and a clear message',
        ),
      },
      {
        icon: 'image',
        title: t('Fayl qabul qilish', 'Загрузка файлов', 'File uploads'),
        text: t(
          'Rasm yuklash, turi va hajmini tekshirish',
          'Загрузка картинок, проверка типа и размера',
          'Uploading images, checking type and size',
        ),
      },
      {
        icon: 'lock',
        title: t('Login', 'Вход', 'Login'),
        text: t(
          'Sessiya va token bilan foydalanuvchini tanish',
          'Сессии и токены для распознавания пользователя',
          'Recognising a user with sessions and tokens',
        ),
      },
    ],
    result: t(
      'O‘quvchi oddiy sayt yoki ilova uchun REST API’ni o‘zi yozadi.',
      'Ученик сам пишет REST API для простого сайта или приложения.',
      'The student writes a REST API for a simple site or app alone.',
    ),
  },
  {
    title: t('PostgreSQL'),
    text: t(
      'Ma’lumotlar bazasi: jadvallar va SQL so‘rovlar',
      'База данных: таблицы и SQL-запросы',
      'Databases: tables and SQL queries',
    ),
    art: 'postgresql',
    image: '',
    details: t(
      'Dastur yopilganda ham ma’lumot yo‘qolmasligi kerak. O‘quvchi jadval tuzishni, ma’lumot qo‘shish va qidirishni avval sof SQL’da, keyin kod orqali o‘rganadi.',
      'Данные не должны пропадать, когда программу закрыли. Ученик учится создавать таблицы, добавлять и искать данные сначала на чистом SQL, а затем из кода.',
      'Data must survive after the program is closed. Students learn to design tables, add data and search it, first in plain SQL and then from code.',
    ),
    facts: [
      {
        value: t('Noldan', 'С нуля', 'From zero'),
        label: t('boshlanadi', 'можно начинать', 'when to start'),
      },
      {
        value: t('UZ / RU'),
        label: t('dars tili', 'язык занятий', 'teaching languages'),
      },
    ],
    topics: [
      {
        icon: 'table',
        title: t('SQL asoslari', 'Основы SQL', 'SQL basics'),
        text: t('SELECT, WHERE, ORDER BY, INSERT, UPDATE'),
      },
      {
        icon: 'link',
        title: t(
          'Jadvallarni bog‘lash',
          'Связи между таблицами',
          'Linking tables',
        ),
        text: t(
          'Kalitlar, JOIN, bir-ko‘p va ko‘p-ko‘p bog‘lanish',
          'Ключи, JOIN, связи один-ко-многим и многие-ко-многим',
          'Keys, JOIN, one-to-many and many-to-many',
        ),
      },
      {
        icon: 'chart',
        title: t('Hisobotlar', 'Отчёты', 'Reports'),
        text: t(
          'GROUP BY, o‘rtacha, soni va yig‘indi',
          'GROUP BY, среднее, количество и сумма',
          'GROUP BY, averages, counts and sums',
        ),
      },
      {
        icon: 'code',
        title: t('Koddan ulanish', 'Работа из кода', 'Using it from code'),
        text: t(
          'Prisma va TypeORM orqali ishlash',
          'Работа через Prisma и TypeORM',
          'Working through Prisma and TypeORM',
        ),
      },
      {
        icon: 'clock',
        title: t('Tezlik', 'Скорость', 'Speed'),
        text: t(
          'Indekslar va sekin so‘rovni topish',
          'Индексы и поиск медленных запросов',
          'Indexes and finding slow queries',
        ),
      },
      {
        icon: 'lock',
        title: t('Zaxira nusxa', 'Резервная копия', 'Backups'),
        text: t(
          'Ma’lumotni saqlab qo‘yish va qayta tiklash',
          'Сохранение и восстановление данных',
          'Saving data and restoring it',
        ),
      },
    ],
    result: t(
      'O‘quvchi loyiha uchun jadvallarni tuzadi va kerakli hisobotni SQL’da oladi.',
      'Ученик проектирует таблицы для проекта и получает нужный отчёт на SQL.',
      'The student designs tables for a project and gets the report they need in SQL.',
    ),
  },
  {
    title: t('Docker'),
    text: t(
      'Dasturni har qanday kompyuterda bir xil ishlatish',
      'Одинаковый запуск программы на любом компьютере',
      'Running a program the same way anywhere',
    ),
    art: 'docker',
    image: '',
    details: t(
      'Dastur kerakli hamma narsasi bilan bitta konteynerga joylanadi, shuning uchun “menda ishlayapti-ku” degan muammo yo‘qoladi. O‘quvchi sayt, server va bazani bitta buyruq bilan ishga tushiradi.',
      'Программа упаковывается в контейнер вместе со всем нужным, и проблема «а у меня работает» исчезает. Ученик запускает сайт, сервер и базу одной командой.',
      'A program is packed into a container with everything it needs, so “it works on my machine” stops being a problem. Students start a site, a server and a database with one command.',
    ),
    facts: [
      {
        value: t('Node.js’dan keyin', 'После Node.js', 'After Node.js'),
        label: t('boshlanadi', 'можно начинать', 'when to start'),
      },
      {
        value: t('UZ / RU'),
        label: t('dars tili', 'язык занятий', 'teaching languages'),
      },
    ],
    topics: [
      {
        icon: 'box',
        title: t(
          'Image va konteyner',
          'Образ и контейнер',
          'Images and containers',
        ),
        text: t(
          'Farqi nimada, qanday ishga tushadi',
          'В чём разница и как их запускать',
          'How they differ and how to run them',
        ),
      },
      {
        icon: 'text',
        title: t('Dockerfile'),
        text: t(
          'O‘z loyihangizni konteynerga joylash',
          'Упаковка своего проекта в контейнер',
          'Packing your own project into a container',
        ),
      },
      {
        icon: 'layers',
        title: t('Docker Compose'),
        text: t(
          'Sayt, server va bazani birga ishlatish',
          'Совместный запуск сайта, сервера и базы',
          'Running a site, a server and a database together',
        ),
      },
      {
        icon: 'globe',
        title: t('Serverga chiqarish', 'Публикация на сервере', 'Deployment'),
        text: t(
          'Tayyor loyihani serverda ishga tushirish',
          'Запуск готового проекта на сервере',
          'Starting a finished project on a server',
        ),
      },
      {
        icon: 'table',
        title: t('Ma’lumotni saqlash', 'Хранение данных', 'Keeping data'),
        text: t(
          'Volume: konteyner o‘chsa ham baza qoladi',
          'Volume: база остаётся, даже если контейнер удалён',
          'Volumes: the database stays even if the container is removed',
        ),
      },
      {
        icon: 'bug',
        title: t('Loglar va xatolar', 'Логи и ошибки', 'Logs and errors'),
        text: t(
          'Konteyner nega to‘xtaganini aniqlash',
          'Как понять, почему контейнер остановился',
          'Finding out why a container stopped',
        ),
      },
    ],
    result: t(
      'O‘quvchi o‘z loyihasini bitta buyruq bilan istalgan kompyuterda ishga tushiradi.',
      'Ученик запускает свой проект на любом компьютере одной командой.',
      'The student starts their project on any computer with one command.',
    ),
  },
];
