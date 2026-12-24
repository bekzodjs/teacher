import { t } from './text.js';

/** Git, Python va Flutter. */
export const TOOL_SUBJECTS = [
  {
    title: t('Git va GitHub', 'Git и GitHub', 'Git and GitHub'),
    text: t(
      'Kod tarixi va jamoada ishlash',
      'История кода и работа в команде',
      'Code history and working in a team',
    ),
    art: 'git',
    image: '',
    details: t(
      'Git har bir o‘zgarishni eslab qoladi, xato qilinsa orqaga qaytish mumkin. GitHub’da esa o‘quvchi ishini saqlaydi, jamoa bilan ishlaydi va bo‘lajak ish beruvchiga ko‘rsatadi.',
      'Git помнит каждое изменение, и при ошибке можно вернуться назад. На GitHub ученик хранит свои работы, сотрудничает с командой и показывает их будущему работодателю.',
      'Git remembers every change, so a mistake can be undone. On GitHub students keep their work, cooperate with a team and show it to a future employer.',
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
        icon: 'check',
        title: t('Commit'),
        text: t(
          'O‘zgarishni saqlash va tushunarli izoh yozish',
          'Сохранение изменений и понятные описания',
          'Saving changes with a clear message',
        ),
      },
      {
        icon: 'branch',
        title: t('Branch va merge', 'Ветки и слияние', 'Branches and merging'),
        text: t(
          'Bir paytda bir necha ish, keyin ularni birlashtirish',
          'Несколько задач сразу и их объединение',
          'Several tasks at once, then joining them',
        ),
      },
      {
        icon: 'users',
        title: t('Pull request'),
        text: t(
          'Kodni ko‘rib chiqish va fikr bildirish',
          'Просмотр кода и обратная связь',
          'Reviewing code and giving feedback',
        ),
      },
      {
        icon: 'image',
        title: t('Portfolio', 'Портфолио', 'Portfolio'),
        text: t(
          'GitHub sahifasini tartibli yuritish',
          'Аккуратная страница на GitHub',
          'Keeping a tidy GitHub page',
        ),
      },
      {
        icon: 'loop',
        title: t('Orqaga qaytish', 'Возврат назад', 'Undoing'),
        text: t(
          'Xato o‘zgarishni bekor qilish, eski holatni ko‘rish',
          'Отмена ошибочных изменений, просмотр прежних версий',
          'Undoing a wrong change and viewing old versions',
        ),
      },
      {
        icon: 'bug',
        title: t('Konfliktlar', 'Конфликты', 'Conflicts'),
        text: t(
          'Ikki kishi bitta qatorni o‘zgartirsa, uni hal qilish',
          'Что делать, если двое изменили одну строку',
          'What to do when two people change the same line',
        ),
      },
    ],
    result: t(
      'O‘quvchi jamoada ishlay oladi va GitHub’da ko‘rsatadigan ishlari bo‘ladi.',
      'Ученик умеет работать в команде и имеет работы, которые можно показать на GitHub.',
      'The student can work in a team and has projects to show on GitHub.',
    ),
  },
  {
    title: t('Python'),
    text: t(
      'Sodda yoziladigan, birinchi til uchun qulay',
      'Простой синтаксис, удобен как первый язык',
      'Simple to write, a comfortable first language',
    ),
    art: 'python',
    image: '',
    details: t(
      'Yozilishi oddiy matnga yaqin, shuning uchun diqqat til qoidalariga emas, masalaning o‘ziga qaratiladi. Maktab o‘quvchisi birinchi darslardanoq ishlaydigan dastur yozadi. Matematika bilan ham yaxshi bog‘lanadi.',
      'Запись близка к обычному тексту, поэтому внимание уходит на саму задачу, а не на правила языка. Школьник пишет работающие программы с первых занятий. Хорошо сочетается с математикой.',
      'It reads almost like plain text, so attention goes to the problem and not to the rules of the language. School students write working programs from the first lessons. It also links well with maths.',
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
        icon: 'text',
        title: t('Til asoslari', 'Основы языка', 'Language basics'),
        text: t(
          'O‘zgaruvchi, shart, sikl, funksiya',
          'Переменные, условия, циклы, функции',
          'Variables, conditions, loops, functions',
        ),
      },
      {
        icon: 'table',
        title: t('Ma’lumot tuzilmalari', 'Структуры данных', 'Data structures'),
        text: t(
          'Ro‘yxat, lug‘at, to‘plam va matn bilan ishlash',
          'Списки, словари, множества, работа со строками',
          'Lists, dictionaries, sets and strings',
        ),
      },
      {
        icon: 'target',
        title: t(
          'Algoritmik masalalar',
          'Алгоритмические задачи',
          'Algorithm problems',
        ),
        text: t(
          'Qidirish, saralash, matematik masalalarni kodda yechish',
          'Поиск, сортировка, решение математических задач в коде',
          'Searching, sorting, solving maths problems in code',
        ),
      },
      {
        icon: 'play',
        title: t('Kichik loyihalar', 'Небольшие проекты', 'Small projects'),
        text: t(
          'O‘yin, hisoblagich, fayllar bilan ishlash',
          'Игра, калькулятор, работа с файлами',
          'A game, a calculator, working with files',
        ),
      },
      {
        icon: 'calc',
        title: t('Matematika kodda', 'Математика в коде', 'Maths in code'),
        text: t(
          'Tub sonlar, tenglama yechish, ehtimolni tajribada tekshirish',
          'Простые числа, уравнения, проверка вероятности опытом',
          'Primes, equations, testing probability by experiment',
        ),
      },
      {
        icon: 'bug',
        title: t('Xatoni topish', 'Поиск ошибок', 'Debugging'),
        text: t(
          'Traceback’ni o‘qish va sababini qidirish',
          'Чтение traceback и поиск причины',
          'Reading a traceback and finding the cause',
        ),
      },
    ],
    result: t(
      'O‘quvchi masalani o‘zi kodga aylantiradi va kichik loyihasini ko‘rsata oladi.',
      'Ученик сам превращает задачу в код и может показать небольшой проект.',
      'The student turns a problem into code alone and has a small project to show.',
    ),
  },
  {
    title: t('Flutter'),
    text: t(
      'Bitta koddan Android va iPhone ilovasi',
      'Приложение для Android и iPhone из одного кода',
      'One codebase for Android and iPhone apps',
    ),
    art: 'flutter',
    image: '',
    details: t(
      'Dart tilida bir marta yozilgan kod ikkala telefonda ham ishlaydi. O‘quvchi o‘z ilovasini o‘z telefonida ko‘radi, bu esa o‘rganishga qiziqishni oshiradi.',
      'Код на языке Dart пишется один раз и работает на обоих типах телефонов. Ученик видит своё приложение на собственном телефоне, и это усиливает интерес к учёбе.',
      'Code written once in Dart runs on both kinds of phone. Students see their own app on their own phone, which keeps them interested.',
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
        icon: 'text',
        title: t('Dart asoslari', 'Основы Dart', 'Dart basics'),
        text: t(
          'Turlar, funksiyalar, klasslar',
          'Типы, функции, классы',
          'Types, functions, classes',
        ),
      },
      {
        icon: 'grid',
        title: t('Vidjetlar', 'Виджеты', 'Widgets'),
        text: t(
          'Ekranni tayyor bo‘laklardan yig‘ish',
          'Сборка экрана из готовых частей',
          'Building a screen from ready-made parts',
        ),
      },
      {
        icon: 'loop',
        title: t(
          'Sahifalar va holat',
          'Экраны и состояние',
          'Screens and state',
        ),
        text: t(
          'Ekranlar orasida o‘tish, ma’lumotni yangilash',
          'Переходы между экранами, обновление данных',
          'Moving between screens, updating data',
        ),
      },
      {
        icon: 'link',
        title: t('API bilan ishlash', 'Работа с API', 'Working with an API'),
        text: t(
          'Internetdan ma’lumot olib, ilovada ko‘rsatish',
          'Получение данных из интернета и показ в приложении',
          'Loading data from the internet into the app',
        ),
      },
      {
        icon: 'palette',
        title: t('Dizayn', 'Дизайн', 'Design'),
        text: t(
          'Material vidjetlari, ranglar, tungi rejim',
          'Виджеты Material, цвета, тёмная тема',
          'Material widgets, colours, dark mode',
        ),
      },
      {
        icon: 'mobile',
        title: t(
          'Telefonda ishga tushirish',
          'Запуск на телефоне',
          'Running on a phone',
        ),
        text: t(
          'Emulyator, haqiqiy telefon, ilova faylini yig‘ish',
          'Эмулятор, настоящий телефон, сборка приложения',
          'Emulator, a real phone, building the app file',
        ),
      },
    ],
    result: t(
      'O‘quvchi internetdan ma’lumot oladigan ilovani o‘z telefoniga o‘rnatadi.',
      'Ученик устанавливает на свой телефон приложение, которое получает данные из интернета.',
      'The student installs an app of their own that loads data from the internet.',
    ),
  },
];
