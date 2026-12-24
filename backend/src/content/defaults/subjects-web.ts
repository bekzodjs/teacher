import { t } from './text.js';

/** HTML dan Tailwind gacha. */
export const WEB_SUBJECTS = [
  {
    title: t('HTML'),
    text: t(
      'Sahifaning tuzilishi: sarlavha, matn, rasm, forma',
      'Структура страницы: заголовки, текст, картинки, формы',
      'Page structure: headings, text, images, forms',
    ),
    art: 'html',
    image: '',
    details: t(
      'Har qanday sayt HTML’dan boshlanadi: u sahifada nima borligini belgilaydi. Natija darrov ekranda ko‘rinadi, shuning uchun yangi boshlovchilarga qulay. O‘quvchi birinchi darsdayoq o‘z sahifasini ochadi.',
      'С HTML начинается любой сайт: он описывает, что есть на странице. Результат сразу виден на экране, поэтому начинать с него удобно. Уже на первом занятии ученик открывает собственную страницу.',
      'Every site starts with HTML: it says what is on the page. The result shows on screen at once, which makes it a good place to begin. Students open a page of their own in the first lesson.',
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
        title: t('Sahifa tuzilishi', 'Структура страницы', 'Page structure'),
        text: t(
          'Sarlavhalar, paragraf, ro‘yxat, bo‘limlar',
          'Заголовки, абзацы, списки, разделы',
          'Headings, paragraphs, lists, sections',
        ),
      },
      {
        icon: 'link',
        title: t(
          'Havola va rasmlar',
          'Ссылки и изображения',
          'Links and images',
        ),
        text: t(
          'Sahifalarni bog‘lash, rasmni to‘g‘ri qo‘yish',
          'Связь страниц, правильная вставка картинок',
          'Linking pages and placing images properly',
        ),
      },
      {
        icon: 'form',
        title: t('Formalar', 'Формы', 'Forms'),
        text: t(
          'Maydonlar, tugmalar, to‘ldirilganini tekshirish',
          'Поля, кнопки, проверка заполнения',
          'Fields, buttons, checking what was filled in',
        ),
      },
      {
        icon: 'search',
        title: t('Semantik HTML', 'Семантический HTML', 'Semantic HTML'),
        text: t(
          'Qidiruv tizimi va ekran o‘quvchi dastur tushunadigan sahifa',
          'Страница, понятная поиску и программам чтения с экрана',
          'A page that search engines and screen readers understand',
        ),
      },
      {
        icon: 'table',
        title: t(
          'Jadval va ro‘yxatlar',
          'Таблицы и списки',
          'Tables and lists',
        ),
        text: t(
          'Dars jadvali kabi ma’lumotni tartibli ko‘rsatish',
          'Аккуратный показ данных, например расписания',
          'Showing data neatly, such as a timetable',
        ),
      },
      {
        icon: 'globe',
        title: t(
          'Saytni internetga chiqarish',
          'Публикация сайта',
          'Putting a site online',
        ),
        text: t(
          'Tayyor sahifani GitHub Pages orqali boshqalarga ko‘rsatish',
          'Показ готовой страницы через GitHub Pages',
          'Sharing a finished page through GitHub Pages',
        ),
      },
    ],
    result: t(
      'O‘quvchida to‘g‘ri tuzilgan bir necha sahifali shaxsiy sayt bo‘ladi.',
      'У ученика есть личный сайт из нескольких правильно построенных страниц.',
      'The student has a personal site with several well-structured pages.',
    ),
  },
  {
    title: t('CSS'),
    text: t(
      'Ko‘rinish: rang, joylashuv, har xil ekran',
      'Внешний вид: цвет, расположение, разные экраны',
      'The look: colour, layout, every screen size',
    ),
    art: 'css',
    image: '',
    details: t(
      'CSS bir xil sahifani butunlay boshqacha ko‘rsata oladi. Darsda tayyor maketni o‘zimiz sahifaga aylantiramiz va uni telefonda ham, kompyuterda ham tekshiramiz.',
      'CSS может полностью изменить вид одной и той же страницы. На занятиях мы сами превращаем готовый макет в страницу и проверяем её на телефоне и компьютере.',
      'CSS can make the same page look completely different. In class we turn a finished design into a real page and check it on a phone and on a computer.',
    ),
    facts: [
      {
        value: t('HTML’dan keyin', 'После HTML', 'After HTML'),
        label: t('boshlanadi', 'можно начинать', 'when to start'),
      },
      {
        value: t('UZ / RU'),
        label: t('dars tili', 'язык занятий', 'teaching languages'),
      },
    ],
    topics: [
      {
        icon: 'palette',
        title: t('Rang va shrift', 'Цвет и шрифт', 'Colour and type'),
        text: t(
          'O‘lcham, oraliq, soya, fon',
          'Размеры, отступы, тени, фон',
          'Sizes, spacing, shadows, backgrounds',
        ),
      },
      {
        icon: 'grid',
        title: t('Flexbox va Grid', 'Flexbox и Grid', 'Flexbox and Grid'),
        text: t(
          'Bloklarni tartibli joylashtirish',
          'Аккуратное расположение блоков',
          'Laying blocks out neatly',
        ),
      },
      {
        icon: 'mobile',
        title: t(
          'Moslashuvchan sahifa',
          'Адаптивная вёрстка',
          'Responsive pages',
        ),
        text: t(
          'Telefon, planshet va kompyuterda qulay sayt',
          'Сайт, удобный на телефоне, планшете и компьютере',
          'A site that works on phone, tablet and computer',
        ),
      },
      {
        icon: 'play',
        title: t('Harakat', 'Анимация', 'Motion'),
        text: t(
          'O‘tishlar va sodda animatsiyalar',
          'Переходы и простые анимации',
          'Transitions and simple animations',
        ),
      },
      {
        icon: 'target',
        title: t('Selektorlar', 'Селекторы', 'Selectors'),
        text: t(
          'Kerakli elementni topish, qaysi qoida ustun kelishi',
          'Поиск нужного элемента, приоритет правил',
          'Finding the right element and which rule wins',
        ),
      },
      {
        icon: 'image',
        title: t(
          'Maketdan sahifaga',
          'От макета к странице',
          'From design to page',
        ),
        text: t(
          'Tayyor dizaynni o‘lchamlari bilan aniq ko‘chirish',
          'Точный перенос готового дизайна в код',
          'Turning a finished design into code precisely',
        ),
      },
    ],
    result: t(
      'O‘quvchi tayyor maketga qarab, telefonda ham chiroyli turadigan sahifa yasaydi.',
      'Ученик по готовому макету делает страницу, которая хорошо выглядит и на телефоне.',
      'The student builds a page from a design, and it looks good on a phone too.',
    ),
  },
  {
    title: t('JavaScript'),
    text: t(
      'Sahifaga jon kiritadigan dasturlash tili',
      'Язык, который оживляет страницу',
      'The language that brings a page to life',
    ),
    art: 'javascript',
    image: '',
    details: t(
      'Brauzerda ham, serverda ham ishlaydigan til. Tugma bosilganda nima bo‘lishi, ma’lumot qayerdan kelishi va sahifa qanday o‘zgarishi shu yerda o‘rganiladi. TypeScript, React va Node.js uchun poydevor.',
      'Язык, который работает и в браузере, и на сервере. Здесь изучают, что происходит по нажатию кнопки, откуда приходят данные и как меняется страница. Основа для TypeScript, React и Node.js.',
      'A language that runs in the browser and on the server. Here you learn what happens on a click, where data comes from and how the page changes. The foundation for TypeScript, React and Node.js.',
    ),
    facts: [
      {
        value: t('HTML’dan keyin', 'После HTML', 'After HTML'),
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
          'O‘zgaruvchilar, massivlar, obyektlar, funksiyalar',
          'Переменные, массивы, объекты, функции',
          'Variables, arrays, objects, functions',
        ),
      },
      {
        icon: 'form',
        title: t('DOM va hodisalar', 'DOM и события', 'DOM and events'),
        text: t(
          'Tugma, forma va sahifani kod bilan boshqarish',
          'Управление кнопками, формами и страницей из кода',
          'Controlling buttons, forms and the page from code',
        ),
      },
      {
        icon: 'clock',
        title: t('Asinxron kod', 'Асинхронный код', 'Asynchronous code'),
        text: t(
          'Promise, async/await, serverdan ma’lumot olish',
          'Promise, async/await, получение данных с сервера',
          'Promises, async/await, fetching data from a server',
        ),
      },
      {
        icon: 'play',
        title: t('Amaliy ishlar', 'Практика', 'Practice projects'),
        text: t(
          'Kalkulyator, test, vazifalar ro‘yxati',
          'Калькулятор, тест, список задач',
          'A calculator, a quiz, a to-do list',
        ),
      },
      {
        icon: 'bug',
        title: t('Xatolarni ushlash', 'Обработка ошибок', 'Handling errors'),
        text: t(
          'try, catch va brauzer konsolida xatoni qidirish',
          'try, catch и поиск ошибок в консоли браузера',
          'try, catch and finding errors in the browser console',
        ),
      },
      {
        icon: 'box',
        title: t('Ma’lumotni saqlash', 'Хранение данных', 'Saving data'),
        text: t(
          'Sahifa yopilganda ham qoladigan sozlamalar: localStorage, JSON',
          'Настройки, которые не пропадают: localStorage, JSON',
          'Settings that stay after closing the page: localStorage, JSON',
        ),
      },
    ],
    result: t(
      'O‘quvchi tugmalar, forma va serverdan kelgan ma’lumot bilan ishlaydigan ilova yozadi.',
      'Ученик пишет приложение с кнопками, формой и данными с сервера.',
      'The student writes an app with buttons, a form and data from a server.',
    ),
  },
  {
    title: t('TypeScript'),
    text: t(
      'JavaScript’ning xatoni oldindan ko‘rsatadigan varianti',
      'JavaScript, который заранее показывает ошибки',
      'JavaScript that points out mistakes early',
    ),
    art: 'typescript',
    image: '',
    details: t(
      'Kodga turlar qo‘shiladi va muharrir xatoni dastur ishga tushmasdan oldin ko‘rsatadi. Loyiha kattalashganda ham kodni tushunish va o‘zgartirish oson qoladi. JavaScript’dan keyingi tabiiy qadam.',
      'К коду добавляются типы, и редактор показывает ошибку ещё до запуска программы. Даже большой проект остаётся понятным и удобным для изменений. Естественный шаг после JavaScript.',
      'Types are added to the code, and the editor shows a mistake before the program even runs. Large projects stay readable and easy to change. The natural step after JavaScript.',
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
        icon: 'text',
        title: t('Asosiy turlar', 'Базовые типы', 'Basic types'),
        text: t(
          'string, number, massiv, obyekt va ularni to‘g‘ri belgilash',
          'string, number, массивы, объекты и их описание',
          'string, number, arrays, objects and describing them',
        ),
      },
      {
        icon: 'box',
        title: t('Interface va type', 'Interface и type', 'Interface and type'),
        text: t(
          'O‘z ma’lumotingiz shaklini tasvirlash',
          'Описание формы собственных данных',
          'Describing the shape of your own data',
        ),
      },
      {
        icon: 'layers',
        title: t('Generic’lar', 'Дженерики', 'Generics'),
        text: t(
          'Har xil tur bilan ishlaydigan bitta funksiya yozish',
          'Одна функция для разных типов данных',
          'One function that works with many types',
        ),
      },
      {
        icon: 'code',
        title: t(
          'Loyihada qo‘llash',
          'TypeScript в проекте',
          'TypeScript in a project',
        ),
        text: t(
          'React va Node.js kodini TypeScript’da yozish',
          'React и Node.js на TypeScript',
          'Writing React and Node.js in TypeScript',
        ),
      },
      {
        icon: 'check',
        title: t('Union va null', 'Union и null', 'Unions and null'),
        text: t(
          'Qiymat bo‘lmasligi mumkin bo‘lgan holatlarni hisobga olish',
          'Учёт случаев, когда значения может не быть',
          'Handling cases where a value may be missing',
        ),
      },
      {
        icon: 'gear',
        title: t('Sozlash', 'Настройка', 'Setup'),
        text: t(
          'tsconfig, strict rejimi, JavaScript loyihani bosqichma-bosqich o‘tkazish',
          'tsconfig, режим strict, постепенный перевод проекта с JavaScript',
          'tsconfig, strict mode, moving a JavaScript project over step by step',
        ),
      },
    ],
    result: t(
      'O‘quvchi o‘z JavaScript loyihasini TypeScript’ga o‘tkaza oladi va xato matnlarini tushunadi.',
      'Ученик переводит свой проект с JavaScript на TypeScript и понимает сообщения об ошибках.',
      'The student can move a JavaScript project to TypeScript and understands the error messages.',
    ),
  },
  {
    title: t('React.js'),
    text: t(
      'Zamonaviy interfeys: komponentlardan yig‘ilgan sayt',
      'Современный интерфейс: сайт из компонентов',
      'Modern interfaces: a site built from components',
    ),
    art: 'react',
    image: '',
    details: t(
      'Sayt kichik bo‘laklardan, ya’ni komponentlardan yig‘iladi va har birini qayta ishlatish mumkin. JavaScript asoslarini bilgan o‘quvchi uchun keyingi qadam. Siz ko‘rib turgan sayt ham React’da qilingan.',
      'Сайт собирается из небольших частей, компонентов, и каждую можно использовать снова. Следующий шаг для тех, кто знает основы JavaScript. Сайт, который вы сейчас смотрите, тоже сделан на React.',
      'A site is assembled from small parts called components, each of which can be reused. The next step for students who know basic JavaScript. The site you are looking at is made with React too.',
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
        icon: 'layers',
        title: t(
          'Komponentlar va props',
          'Компоненты и props',
          'Components and props',
        ),
        text: t(
          'Sahifani mustaqil bo‘laklarga ajratish',
          'Деление страницы на самостоятельные части',
          'Splitting a page into independent parts',
        ),
      },
      {
        icon: 'loop',
        title: t('Holat (state)', 'Состояние (state)', 'State'),
        text: t(
          'Foydalanuvchi harakatiga qarab ekranni yangilash',
          'Обновление экрана в ответ на действия пользователя',
          'Updating the screen as the user acts',
        ),
      },
      {
        icon: 'code',
        title: t('Hook’lar', 'Хуки', 'Hooks'),
        text: t(
          'useState, useEffect va o‘z hook’ingizni yozish',
          'useState, useEffect и собственные хуки',
          'useState, useEffect and writing your own',
        ),
      },
      {
        icon: 'link',
        title: t(
          'Serverga ulash',
          'Связь с сервером',
          'Connecting to a server',
        ),
        text: t(
          'API’dan ma’lumot olish, yuklanish va xato holatlari',
          'Получение данных из API, состояния загрузки и ошибки',
          'Loading data from an API, loading and error states',
        ),
      },
      {
        icon: 'form',
        title: t('Formalar', 'Формы', 'Forms'),
        text: t(
          'Yozilganini tekshirish va xatoni joyida ko‘rsatish',
          'Проверка ввода и сообщения об ошибках на месте',
          'Checking input and showing errors in place',
        ),
      },
      {
        icon: 'globe',
        title: t('Sahifalar', 'Маршруты', 'Routing'),
        text: t(
          'Bir necha sahifali ilova, manzilga qarab ochilish',
          'Приложение из нескольких страниц с адресами',
          'An app with several pages and addresses',
        ),
      },
    ],
    result: t(
      'O‘quvchi serverga ulangan, bir necha sahifali React ilovasini mustaqil yig‘adi.',
      'Ученик самостоятельно собирает многостраничное приложение на React, связанное с сервером.',
      'The student builds a multi-page React app connected to a server on their own.',
    ),
  },
  {
    title: t('Vue.js'),
    text: t(
      'Sodda shablonlar bilan interaktiv interfeys',
      'Интерактивный интерфейс на простых шаблонах',
      'Interactive interfaces with simple templates',
    ),
    art: 'vue',
    image: '',
    details: t(
      'Vue’da sahifa tanish HTML’ga o‘xshaydi, shuning uchun birinchi interaktiv ilova tez tayyor bo‘ladi. Uni Najot Ta’limdagi Full-Stack bootcamp’da (NodeJS + VueJS) o‘rganganman. Darsda kichik mashqdan boshlab, serverga ulangan ilovagacha boramiz.',
      'Во Vue страница похожа на знакомый HTML, поэтому первое интерактивное приложение получается быстро. Мой опыт с Vue: Full-Stack bootcamp (NodeJS + VueJS) в Najot Ta’lim. На занятиях идём от маленького упражнения до приложения, связанного с сервером.',
      'In Vue a page looks like familiar HTML, so the first interactive app comes together quickly. I learned it at the Najot Ta’lim Full-Stack bootcamp (NodeJS + VueJS). In class we go from a small exercise to an app connected to a server.',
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
        icon: 'code',
        title: t(
          'Shablon va direktivalar',
          'Шаблоны и директивы',
          'Templates and directives',
        ),
        text: t(
          'v-if, v-for, v-bind va v-on bilan sahifani boshqarish',
          'Управление страницей через v-if, v-for, v-bind и v-on',
          'Driving a page with v-if, v-for, v-bind and v-on',
        ),
      },
      {
        icon: 'loop',
        title: t('Reaktivlik', 'Реактивность', 'Reactivity'),
        text: t(
          'ref, reactive va computed: ma’lumot o‘zgarsa, ekran ham o‘zgaradi',
          'ref, reactive и computed: меняются данные, меняется и экран',
          'ref, reactive and computed: when data changes, so does the screen',
        ),
      },
      {
        icon: 'layers',
        title: t('Komponentlar', 'Компоненты', 'Components'),
        text: t(
          'Props, hodisalar va slot orqali bo‘laklarni bog‘lash',
          'Связь частей через props, события и слоты',
          'Connecting parts through props, events and slots',
        ),
      },
      {
        icon: 'form',
        title: t('Formalar', 'Формы', 'Forms'),
        text: t(
          'v-model bilan kiritilgan ma’lumotni olish va tekshirish',
          'Получение и проверка ввода с помощью v-model',
          'Reading and checking input with v-model',
        ),
      },
      {
        icon: 'globe',
        title: t(
          'Vue Router va Pinia',
          'Vue Router и Pinia',
          'Vue Router and Pinia',
        ),
        text: t(
          'Bir necha sahifa va ular uchun umumiy ma’lumot',
          'Несколько страниц и общие для них данные',
          'Several pages and the data they share',
        ),
      },
      {
        icon: 'link',
        title: t(
          'Serverga ulash',
          'Связь с сервером',
          'Connecting to a server',
        ),
        text: t(
          'API’dan ma’lumot olish, yuklanish va xato holatlari',
          'Получение данных из API, состояния загрузки и ошибки',
          'Loading data from an API, loading and error states',
        ),
      },
    ],
    result: t(
      'O‘quvchi serverga ulangan, bir necha sahifali Vue ilovasini mustaqil yig‘adi.',
      'Ученик самостоятельно собирает многостраничное приложение на Vue, связанное с сервером.',
      'The student builds a multi-page Vue app connected to a server on their own.',
    ),
  },
  {
    title: t('Next.js'),
    text: t(
      'React asosidagi tez ochiladigan saytlar',
      'Быстрые сайты на основе React',
      'Fast sites built on React',
    ),
    art: 'nextjs',
    image: '',
    details: t(
      'Sahifa serverda tayyorlanadi, shuning uchun tez ochiladi va qidiruv tizimlari uni oson o‘qiydi. React’ni bilgan o‘quvchi shu yerda to‘liq saytni boshidan oxirigacha yig‘adi.',
      'Страница готовится на сервере, поэтому открывается быстро и легко читается поисковыми системами. Ученик, знающий React, собирает здесь полноценный сайт от начала до конца.',
      'Pages are prepared on the server, so they open quickly and search engines read them easily. Students who know React build a complete site here from start to finish.',
    ),
    facts: [
      {
        value: t('React’dan keyin', 'После React', 'After React'),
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
        title: t(
          'Sahifalar va manzillar',
          'Страницы и адреса',
          'Pages and routes',
        ),
        text: t(
          'Papka tuzilishidan sayt manzillari qanday hosil bo‘ladi',
          'Как из папок получаются адреса сайта',
          'How folders become site addresses',
        ),
      },
      {
        icon: 'server',
        title: t(
          'Serverda chizish',
          'Рендеринг на сервере',
          'Server rendering',
        ),
        text: t(
          'Qaysi sahifa qachon va qayerda tayyorlanadi',
          'Какая страница, когда и где готовится',
          'Which page is prepared when and where',
        ),
      },
      {
        icon: 'box',
        title: t('Ma’lumot olish', 'Получение данных', 'Loading data'),
        text: t(
          'API va bazadan ma’lumot, uni keshda saqlash',
          'Данные из API и базы, кеширование',
          'Data from an API or database, and caching',
        ),
      },
      {
        icon: 'search',
        title: t('SEO va tezlik', 'SEO и скорость', 'SEO and speed'),
        text: t(
          'Sarlavha, tavsif, rasmlarni yengillashtirish',
          'Заголовки, описания, оптимизация картинок',
          'Titles, descriptions, lighter images',
        ),
      },
      {
        icon: 'grid',
        title: t('Umumiy tuzilish', 'Общие макеты', 'Shared layouts'),
        text: t(
          'Layout, yuklanish va xato sahifalari',
          'Layout, страницы загрузки и ошибок',
          'Layouts, loading pages and error pages',
        ),
      },
      {
        icon: 'globe',
        title: t('Serverga chiqarish', 'Публикация', 'Deployment'),
        text: t(
          'Loyihani yig‘ish va internetda ishga tushirish',
          'Сборка проекта и запуск в интернете',
          'Building the project and running it online',
        ),
      },
    ],
    result: t(
      'O‘quvchi qidiruvda topiladigan to‘liq saytni internetga chiqaradi.',
      'Ученик публикует полноценный сайт, который находят поисковые системы.',
      'The student puts a complete site online that search engines can find.',
    ),
  },
  {
    title: t('Tailwind CSS'),
    text: t(
      'Tayyor klasslar bilan tez va bir xil dizayn',
      'Быстрый и единый дизайн из готовых классов',
      'Quick, consistent design from ready classes',
    ),
    art: 'tailwind',
    image: '',
    details: t(
      'Alohida CSS fayl o‘rniga ko‘rinish to‘g‘ridan-to‘g‘ri HTML ichidagi klasslar bilan beriladi. Oraliq va ranglar tayyor shkaladan olinadi, shuning uchun sahifa tartibli chiqadi. Avval CSS’ni bilish kerak.',
      'Вместо отдельного CSS-файла внешний вид задаётся классами прямо в HTML. Отступы и цвета берутся из готовой шкалы, поэтому страница выглядит аккуратно. Сначала нужно знать CSS.',
      'Instead of a separate CSS file, the look is set with classes right in the HTML. Spacing and colours come from a ready scale, so pages look tidy. Students should know CSS first.',
    ),
    facts: [
      {
        value: t('CSS’dan keyin', 'После CSS', 'After CSS'),
        label: t('boshlanadi', 'можно начинать', 'when to start'),
      },
      {
        value: t('UZ / RU'),
        label: t('dars tili', 'язык занятий', 'teaching languages'),
      },
    ],
    topics: [
      {
        icon: 'palette',
        title: t(
          'Klasslar bilan ishlash',
          'Работа с классами',
          'Working with classes',
        ),
        text: t(
          'Rang, oraliq, shrift va o‘lcham shkalasi',
          'Шкала цветов, отступов, шрифтов и размеров',
          'The scale of colours, spacing, type and sizes',
        ),
      },
      {
        icon: 'mobile',
        title: t('Har xil ekran', 'Разные экраны', 'Screen sizes'),
        text: t(
          'sm, md, lg bilan telefondan kompyutergacha',
          'От телефона до компьютера: sm, md, lg',
          'From phone to desktop with sm, md, lg',
        ),
      },
      {
        icon: 'play',
        title: t('Holatlar', 'Состояния', 'States'),
        text: t(
          'hover, focus, tungi rejim',
          'hover, focus, тёмная тема',
          'hover, focus, dark mode',
        ),
      },
      {
        icon: 'layers',
        title: t(
          'O‘z dizayn tizimingiz',
          'Своя дизайн-система',
          'Your own design system',
        ),
        text: t(
          'Loyiha ranglari va qayta ishlatiladigan bloklar',
          'Цвета проекта и повторяемые блоки',
          'Project colours and reusable blocks',
        ),
      },
      {
        icon: 'grid',
        title: t('Joylashuv', 'Расположение блоков', 'Layout'),
        text: t(
          'flex va grid klasslari bilan karta va menyu yig‘ish',
          'Карточки и меню на классах flex и grid',
          'Cards and menus with flex and grid classes',
        ),
      },
      {
        icon: 'box',
        title: t('React bilan birga', 'Вместе с React', 'Together with React'),
        text: t(
          'Takrorlanadigan klasslarni bitta komponentga yig‘ish',
          'Повторяющиеся классы в одном компоненте',
          'Moving repeated classes into one component',
        ),
      },
    ],
    result: t(
      'O‘quvchi yagona uslubdagi sahifani alohida CSS yozmasdan yig‘adi.',
      'Ученик собирает страницу в едином стиле без отдельного CSS.',
      'The student builds a page in one consistent style without writing separate CSS.',
    ),
  },
];
