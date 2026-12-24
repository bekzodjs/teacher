/** Yozilish tartibi: parse-plans.ts */
export const WEB_PLANS = `
@ html
# HTML asoslari | Основы HTML | HTML basics :: Birinchi sahifani noldan yozish | Написать первую страницу с нуля | Write a first page from scratch
Sayt qanday ishlaydi: brauzer, server, fayl | Как работает сайт: браузер, сервер, файл | How a website works: browser, server, file
VS Code va hujjat skeleti: ~<!doctype>~, ~<head>~, ~<body>~ | VS Code и каркас документа: ~<!doctype>~, ~<head>~, ~<body>~ | VS Code and the document skeleton: ~<!doctype>~, ~<head>~, ~<body>~
Sarlavha va matn: ~<h1>~–~<h6>~, ~<p>~, ~<strong>~ | Заголовки и текст: ~<h1>~–~<h6>~, ~<p>~, ~<strong>~ | Headings and text: ~<h1>~–~<h6>~, ~<p>~, ~<strong>~
Ro‘yxatlar: ~<ul>~, ~<ol>~, ~<li>~ | Списки: ~<ul>~, ~<ol>~, ~<li>~ | Lists: ~<ul>~, ~<ol>~, ~<li>~
Havolalar: ~<a href>~, sahifalarni bog‘lash | Ссылки: ~<a href>~, связь страниц | Links: ~<a href>~, connecting pages
Rasmlar: ~<img>~, ~alt~, rasm formatlari | Изображения: ~<img>~, ~alt~, форматы | Images: ~<img>~, ~alt~, image formats
Amaliyot: o‘zim haqimda sahifa | Практика: страница о себе | Practice: a page about me
# Jadval, forma va semantika | Таблицы, формы и семантика | Tables, forms and semantics :: Tartibli va hammaga qulay sahifa yozish | Писать аккуратные и доступные страницы | Write tidy, accessible pages
Jadval: ~<table>~, ~<tr>~, ~<th>~, ~<td>~ | Таблица: ~<table>~, ~<tr>~, ~<th>~, ~<td>~ | Tables: ~<table>~, ~<tr>~, ~<th>~, ~<td>~
Forma: ~<form>~, ~<input>~, ~<label>~, ~<button>~ | Форма: ~<form>~, ~<input>~, ~<label>~, ~<button>~ | Forms: ~<form>~, ~<input>~, ~<label>~, ~<button>~
Forma tekshiruvi: ~required~, ~type~, ~pattern~ | Проверка формы: ~required~, ~type~, ~pattern~ | Form validation: ~required~, ~type~, ~pattern~
Semantik teglar: ~<header>~, ~<nav>~, ~<main>~, ~<footer>~ | Семантические теги: ~<header>~, ~<nav>~, ~<main>~, ~<footer>~ | Semantic tags: ~<header>~, ~<nav>~, ~<main>~, ~<footer>~
Video, audio va xarita joylash: ~<video>~, ~<iframe>~ | Видео, аудио и карта: ~<video>~, ~<iframe>~ | Video, audio and maps: ~<video>~, ~<iframe>~
SEO asoslari: ~<title>~, ~<meta>~, sahifani tekshirish | Основы SEO: ~<title>~, ~<meta>~, проверка страницы | SEO basics: ~<title>~, ~<meta>~, validating a page
Yakuniy sahifa va GitHub Pages | Итоговая страница и GitHub Pages | Final page and GitHub Pages
! Uch sahifali shaxsiy sayt | Личный сайт из трёх страниц | A three-page personal site
- Bosh sahifa, “Men haqimda” va aloqa sahifasi | Главная, «Обо мне» и контакты | Home, About and Contact pages
- Sahifalar orasida menyu | Меню между страницами | A menu linking the pages
- Rasm va jadval | Изображения и таблица | Images and a table
- Tekshiruvli aloqa formasi | Контактная форма с проверкой | A contact form with validation
- Semantik teglar | Семантические теги | Semantic tags
- Internetdagi havola | Ссылка в интернете | A live link
? Hujjat skeletini yoddan yozish | Написать каркас документа по памяти | Write the document skeleton from memory
? Sarlavha, matn va ro‘yxat | Заголовки, текст и списки | Headings, text and lists
? Havola va rasm | Ссылки и изображения | Links and images
? Jadval tuzish | Сделать таблицу | Build a table
? Forma va tekshiruv | Форма и проверка | Forms and validation
? Semantik sahifa | Семантическая страница | A semantic page
? Saytni internetga chiqarish | Опубликовать сайт | Put a site online
@ css
# Asoslar | Основы | Basics :: Sahifaga rang, shrift va oraliq berish | Задать странице цвета, шрифты и отступы | Give a page colour, type and spacing
CSS ulash, qoida tuzilishi, selektorlar | Подключение CSS, строение правила, селекторы | Linking CSS, rule syntax, selectors
Rang va fon: ~color~, ~background~ | Цвет и фон: ~color~, ~background~ | Colour and background: ~color~, ~background~
Shrift: ~font-family~, ~font-size~, ~line-height~ | Шрифт: ~font-family~, ~font-size~, ~line-height~ | Type: ~font-family~, ~font-size~, ~line-height~
Box model: ~margin~, ~padding~, ~border~ | Блочная модель: ~margin~, ~padding~, ~border~ | The box model: ~margin~, ~padding~, ~border~
O‘lchov birliklari: ~px~, ~rem~, ~%~, ~vw~ | Единицы: ~px~, ~rem~, ~%~, ~vw~ | Units: ~px~, ~rem~, ~%~, ~vw~
Ustunlik: qaysi qoida kuchliroq | Приоритет: какое правило сильнее | Specificity: which rule wins
Amaliyot: tashrif qog‘ozi | Практика: визитка | Practice: a business card
# Joylashuv | Раскладка | Layout :: Bloklarni kerakli joyga qo‘yish | Ставить блоки туда, куда нужно | Put blocks exactly where they belong
~display~ va oddiy oqim | ~display~ и обычный поток | ~display~ and normal flow
Flexbox: ~justify-content~, ~align-items~ | Flexbox: ~justify-content~, ~align-items~ | Flexbox: ~justify-content~, ~align-items~
Flexbox: ~flex-wrap~, ~gap~, ~flex-grow~ | Flexbox: ~flex-wrap~, ~gap~, ~flex-grow~ | Flexbox: ~flex-wrap~, ~gap~, ~flex-grow~
Grid: ~grid-template-columns~, ~fr~ | Grid: ~grid-template-columns~, ~fr~ | Grid: ~grid-template-columns~, ~fr~
Grid: ~repeat()~, ~minmax()~, maydonlar | Grid: ~repeat()~, ~minmax()~, области | Grid: ~repeat()~, ~minmax()~, areas
~position~: menyuni ekranga yopishtirish | ~position~: закрепить меню на экране | ~position~: a menu that sticks
Amaliyot: kartalar va galereya | Практика: карточки и галерея | Practice: cards and a gallery
# Moslashuv va harakat | Адаптивность и движение | Responsive design and motion :: Har qurilmada chiroyli ishlaydigan sahifa | Страница, которая хороша на любом устройстве | A page that looks right on every device
Telefon uchun yozish: ~@media~ | Вёрстка для телефона: ~@media~ | Designing for phones: ~@media~
Moslashuvchan o‘lcham: ~clamp()~, ~min()~, ~max()~ | Гибкие размеры: ~clamp()~, ~min()~, ~max()~ | Fluid sizes: ~clamp()~, ~min()~, ~max()~
O‘zgaruvchilar: ~--rang~, ~var()~ | Переменные: ~--color~, ~var()~ | Variables: ~--color~, ~var()~
Holatlar: ~:hover~, ~:focus-visible~, ~::before~ | Состояния: ~:hover~, ~:focus-visible~, ~::before~ | States: ~:hover~, ~:focus-visible~, ~::before~
O‘tish va animatsiya: ~transition~, ~@keyframes~ | Переходы и анимация: ~transition~, ~@keyframes~ | Transitions and animation: ~transition~, ~@keyframes~
Maketdan sahifaga: o‘lchamni aniq ko‘chirish | От макета к странице: точные размеры | From mockup to page: matching sizes
Yakuniy sahifa va kodni tartiblash | Итоговая страница и чистка кода | Final page and tidying the code
! Maket bo‘yicha bir sahifali sayt | Одностраничный сайт по макету | A one-page site from a mockup
- Yuqori menyu va bosh qism | Шапка и главный экран | Header and hero
- Grid’da kartalar | Карточки на Grid | Cards on Grid
- Telefon, planshet va kompyuter ko‘rinishi | Вид для телефона, планшета и компьютера | Phone, tablet and desktop views
- Hover va animatsiya | Hover и анимация | Hover states and animation
- O‘zgaruvchilardagi ranglar | Цвета в переменных | Colours kept in variables
? Selektor va ustunlik | Селекторы и приоритет | Selectors and specificity
? Box model | Блочная модель | The box model
? Flexbox | Flexbox | Flexbox
? Grid | Grid | Grid
? Moslashuvchan sahifa | Адаптивная страница | A responsive page
? Animatsiya | Анимация | Animation
? Maketni aniq ko‘chirish | Точная вёрстка по макету | Match a mockup
@ javascript
# Til asoslari | Основы языка | Language basics :: Oddiy dasturni o‘zi yozish | Самостоятельно написать простую программу | Write a simple program unaided
Konsol, ~let~ va ~const~ | Консоль, ~let~ и ~const~ | The console, ~let~ and ~const~
Turlar: satr, son, mantiqiy qiymat | Типы: строка, число, логическое значение | Types: strings, numbers, booleans
Amallar va taqqoslash: ~===~, ~&&~, ~!~ | Операторы и сравнение: ~===~, ~&&~, ~!~ | Operators and comparison: ~===~, ~&&~, ~!~
Shart: ~if~, ~else~, ~switch~ | Условия: ~if~, ~else~, ~switch~ | Conditions: ~if~, ~else~, ~switch~
Sikl: ~for~, ~while~ | Циклы: ~for~, ~while~ | Loops: ~for~, ~while~
Funksiya: parametr va ~return~ | Функции: параметры и ~return~ | Functions: parameters and ~return~
Amaliyot: “Sonni top” o‘yini | Практика: игра «Угадай число» | Practice: a guess-the-number game
# Ma’lumotlar bilan ishlash | Работа с данными | Working with data :: Ro‘yxat va obyektni erkin ishlatish | Свободно обращаться со списками и объектами | Handle lists and objects with ease
Massivlar: ~push~, ~slice~, ~includes~ | Массивы: ~push~, ~slice~, ~includes~ | Arrays: ~push~, ~slice~, ~includes~
~map~, ~filter~, ~reduce~
Obyektlar va ularning xossalari | Объекты и их свойства | Objects and their properties
Destructuring va spread: ~...~ | Деструктуризация и spread: ~...~ | Destructuring and spread: ~...~
Satrlar: shablon, ~split~, ~join~ | Строки: шаблоны, ~split~, ~join~ | Strings: templates, ~split~, ~join~
Ko‘rinish sohasi va closure | Область видимости и замыкания | Scope and closures
Amaliyot: o‘quvchilar baholari hisoboti | Практика: отчёт по оценкам | Practice: a grades report
# Sahifani boshqarish | Управление страницей | Controlling the page :: Tugma va formani jonlantirish | Оживить кнопки и формы | Bring buttons and forms to life
DOM: ~querySelector~, ~textContent~ | DOM: ~querySelector~, ~textContent~ | The DOM: ~querySelector~, ~textContent~
Hodisalar: ~addEventListener~ | События: ~addEventListener~ | Events: ~addEventListener~
Element yaratish va o‘chirish | Создание и удаление элементов | Creating and removing elements
Klass va uslubni o‘zgartirish: ~classList~ | Классы и стили: ~classList~ | Changing classes and styles: ~classList~
Forma: qiymatni olish va tekshirish | Формы: чтение и проверка значений | Forms: reading and checking values
Hodisa tarqalishi va delegatsiya | Всплытие и делегирование | Bubbling and delegation
Amaliyot: kalkulyator | Практика: калькулятор | Practice: a calculator
# Asinxron kod | Асинхронный код | Asynchronous code :: Serverdan ma’lumot olib ko‘rsatish | Получать данные с сервера и показывать их | Fetch data from a server and show it
Taymerlar va hodisalar navbati | Таймеры и цикл событий | Timers and the event loop
~Promise~, ~then~, ~catch~
~async~, ~await~
~fetch~ va JSON | ~fetch~ и JSON | ~fetch~ and JSON
Xatolar: ~try~, ~catch~, brauzer vositalari | Ошибки: ~try~, ~catch~, инструменты браузера | Errors: ~try~, ~catch~, browser tools
~localStorage~: ma’lumotni saqlash | ~localStorage~: хранение данных | ~localStorage~: keeping data
Amaliyot: ob-havo sahifasi | Практика: страница погоды | Practice: a weather page
# Loyiha | Проект | Project :: O‘rganilganlarni bitta ilovada birlashtirish | Собрать изученное в одном приложении | Bring it all together in one app
Modullar: ~import~, ~export~ | Модули: ~import~, ~export~ | Modules: ~import~, ~export~
Klasslar: ~class~, ~extends~ | Классы: ~class~, ~extends~ | Classes: ~class~, ~extends~
npm va Vite | npm и Vite | npm and Vite
Loyiha rejasi va ma’lumot tuzilishi | План проекта и структура данных | Project plan and data structure
Asosiy funksiyalarni yozish | Основные функции | Building the main features
Xatolarni tuzatish va kodni tozalash | Исправление ошибок и рефакторинг | Fixing bugs and refactoring
Loyiha himoyasi | Защита проекта | Project demo
! Vazifalar ro‘yxati ilovasi | Приложение «Список задач» | A to-do list app
- Qo‘shish, tahrirlash, o‘chirish | Добавление, правка, удаление | Add, edit, delete
- Filtr va qidiruv | Фильтр и поиск | Filter and search
- ~localStorage~ da saqlash | Хранение в ~localStorage~ | Saved in ~localStorage~
- API’dan boshlang‘ich ma’lumot | Начальные данные из API | Starting data from an API
- Modullarga bo‘lingan kod | Код, разбитый на модули | Code split into modules
? Shart, sikl va funksiya | Условия, циклы и функции | Conditions, loops and functions
? Massiv metodlari | Методы массивов | Array methods
? Obyektlar | Объекты | Objects
? DOM va hodisalar | DOM и события | The DOM and events
? Forma tekshiruvi | Проверка форм | Form validation
? ~async~ va ~fetch~ | ~async~ и ~fetch~ | ~async~ and ~fetch~
? Xatoni topish | Поиск ошибок | Debugging
? O‘z ilovasi | Своё приложение | An app of one’s own
@ typescript
# Asosiy turlar | Базовые типы | Core types :: Kodga to‘g‘ri tur berish | Правильно типизировать код | Give code the right types
Nega TypeScript: o‘rnatish, ~tsc~ | Зачем TypeScript: установка, ~tsc~ | Why TypeScript: installing it, ~tsc~
~string~, ~number~, ~boolean~, massivlar | ~string~, ~number~, ~boolean~, массивы | ~string~, ~number~, ~boolean~, arrays
Funksiya turlari va ixtiyoriy parametr | Типы функций и необязательные параметры | Function types and optional parameters
Obyekt turi: ~type~ va ~interface~ | Типы объектов: ~type~ и ~interface~ | Object types: ~type~ and ~interface~
Union va literal turlar | Union и литеральные типы | Union and literal types
Narrowing: ~typeof~, ~in~, ~null~ tekshiruvi | Сужение типов: ~typeof~, ~in~, проверка ~null~ | Narrowing: ~typeof~, ~in~, ~null~ checks
Amaliyot: JavaScript faylni o‘tkazish | Практика: перевод файла с JavaScript | Practice: migrating a JavaScript file
# Loyihada qo‘llash | Применение в проекте | Using it in a project :: Katta loyihada turlarni ishlatish | Использовать типы в большом проекте | Use types across a larger project
Generic funksiya va turlar | Обобщённые функции и типы | Generic functions and types
~keyof~, ~Partial~, ~Pick~, ~Omit~
Klasslar: ~private~, ~readonly~, ~implements~ | Классы: ~private~, ~readonly~, ~implements~ | Classes: ~private~, ~readonly~, ~implements~
~tsconfig~ va ~strict~ rejimi | ~tsconfig~ и режим ~strict~ | ~tsconfig~ and ~strict~ mode
API javobini tekshirish: ~unknown~ | Проверка ответа API: ~unknown~ | Checking API responses: ~unknown~
React komponentida TypeScript | TypeScript в компоненте React | TypeScript in a React component
Yakuniy ish va takrorlash | Итоговая работа и повторение | Final work and review
! JavaScript ilovani TypeScript’ga o‘tkazish | Перевести приложение с JavaScript на TypeScript | Move a JavaScript app to TypeScript
- Hamma fayl ~strict~ rejimida | Все файлы в режиме ~strict~ | Every file in ~strict~ mode
- ~any~ ishlatilmagan | Без ~any~ | No ~any~
- Ma’lumotlar uchun o‘z turlari | Свои типы для данных | Own types for the data
- Kamida bitta generic funksiya | Хотя бы одна обобщённая функция | At least one generic function
? Asosiy turlar | Базовые типы | Core types
? ~type~ va ~interface~ | ~type~ и ~interface~ | ~type~ and ~interface~
? Union va narrowing | Union и сужение | Unions and narrowing
? Generic | Обобщения | Generics
? ~tsconfig~ sozlash | Настройка ~tsconfig~ | Setting up ~tsconfig~
? React bilan ishlatish | Работа с React | Using it with React
@ react
# Komponentlar | Компоненты | Components :: Sahifani bo‘laklardan yig‘ish | Собирать страницу из частей | Build a page out of parts
React nima, Vite bilan loyiha ochish | Что такое React, проект на Vite | What React is, starting with Vite
JSX qoidalari | Правила JSX | The rules of JSX
Komponent va ~props~ | Компонент и ~props~ | Components and ~props~
Shartli chizish | Условный рендеринг | Conditional rendering
Ro‘yxat va ~key~ | Списки и ~key~ | Lists and ~key~
Uslublar: CSS modul, klasslar | Стили: CSS-модули, классы | Styling: CSS modules, classes
Amaliyot: mahsulot kartalari | Практика: карточки товаров | Practice: product cards
# Holat | Состояние | State :: Foydalanuvchi harakatiga javob berish | Реагировать на действия пользователя | Respond to what the user does
Hodisalar va ~useState~ | События и ~useState~ | Events and ~useState~
Obyekt va massivni to‘g‘ri yangilash | Правильное обновление объектов и массивов | Updating objects and arrays correctly
Holatni yuqoriga ko‘tarish | Подъём состояния | Lifting state up
Boshqariladigan forma | Управляемая форма | Controlled forms
Forma xatolarini ko‘rsatish | Показ ошибок формы | Showing form errors
~useReducer~
Amaliyot: savatcha | Практика: корзина | Practice: a shopping cart
# Hook va server | Хуки и сервер | Hooks and the server :: Tashqi ma’lumot bilan ishlash | Работать с внешними данными | Work with outside data
~useEffect~ va uni tozalash | ~useEffect~ и очистка | ~useEffect~ and cleaning up
API’dan ma’lumot olish | Получение данных из API | Fetching from an API
Yuklanish va xato holatlari | Состояния загрузки и ошибки | Loading and error states
~useRef~
O‘z hook’ini yozish | Собственный хук | Writing a custom hook
~useContext~
Amaliyot: kino qidiruvchi | Практика: поиск фильмов | Practice: a film finder
# Ilova va loyiha | Приложение и проект | The app and the project :: To‘liq ilovani topshirish | Сдать готовое приложение | Deliver a finished app
React Router: sahifalar va manzil | React Router: страницы и адреса | React Router: pages and addresses
Himoyalangan sahifa va login | Защищённая страница и вход | Protected pages and login
Tezlik: ~memo~, ~lazy~ | Скорость: ~memo~, ~lazy~ | Performance: ~memo~, ~lazy~
Test: Testing Library | Тесты: Testing Library | Testing: Testing Library
Loyiha tuzilishi | Структура проекта | Structuring a project
Loyihani yig‘ish va internetga chiqarish | Сборка и публикация | Building and deploying
Loyiha himoyasi | Защита проекта | Project demo
! Onlayn do‘kon old qismi | Клиентская часть интернет-магазина | The front end of an online shop
- Mahsulotlar ro‘yxati va sahifasi | Список и страница товара | Product list and product page
- Qidiruv va filtr | Поиск и фильтр | Search and filter
- Savatcha | Корзина | A cart
- API bilan ulangan | Подключение к API | Connected to an API
- Buyurtma formasi | Форма заказа | An order form
- Test va internetdagi havola | Тесты и ссылка в интернете | Tests and a live link
? JSX va ~props~ | JSX и ~props~ | JSX and ~props~
? ~useState~
? Formalar | Формы | Forms
? ~useEffect~ va API | ~useEffect~ и API | ~useEffect~ and APIs
? O‘z hook’i | Собственный хук | A custom hook
? Sahifalar | Маршруты | Routing
? Test yozish | Написание тестов | Writing tests
? Loyihani chiqarish | Публикация проекта | Shipping the project
@ vue
# Shablon va reaktivlik | Шаблоны и реактивность | Templates and reactivity :: Birinchi interaktiv sahifani yozish | Написать первую интерактивную страницу | Write a first interactive page
Vue nima, ~create-vue~ bilan loyiha ochish | Что такое Vue, проект через ~create-vue~ | What Vue is, starting with ~create-vue~
Bitta fayldagi komponent: ~<script setup>~, ~<template>~, ~<style>~ | Однофайловый компонент: ~<script setup>~, ~<template>~, ~<style>~ | Single-file components: ~<script setup>~, ~<template>~, ~<style>~
Matn va atributlar: ~{{ }}~, ~v-bind~ | Текст и атрибуты: ~{{ }}~, ~v-bind~ | Text and attributes: ~{{ }}~, ~v-bind~
Reaktiv ma’lumot: ~ref~ va ~reactive~ | Реактивные данные: ~ref~ и ~reactive~ | Reactive data: ~ref~ and ~reactive~
Hodisalar: ~v-on~ va uning modifikatorlari | События: ~v-on~ и его модификаторы | Events: ~v-on~ and its modifiers
Shart: ~v-if~ va ~v-show~ | Условия: ~v-if~ и ~v-show~ | Conditions: ~v-if~ and ~v-show~
Amaliyot: savol-javob o‘yini | Практика: викторина | Practice: a quiz game
# Ro‘yxat va forma | Списки и формы | Lists and forms :: Foydalanuvchi kiritgan ma’lumot bilan ishlash | Работать с вводом пользователя | Work with what the user enters
Ro‘yxat: ~v-for~ va ~key~ | Списки: ~v-for~ и ~key~ | Lists: ~v-for~ and ~key~
Hisoblanadigan qiymat: ~computed~ | Вычисляемые значения: ~computed~ | Computed values: ~computed~
Forma: ~v-model~ | Формы: ~v-model~ | Forms: ~v-model~
Xatolarni tekshirish va ko‘rsatish | Проверка и показ ошибок | Checking and showing errors
Klass va uslubni ma’lumotga bog‘lash | Привязка классов и стилей | Binding classes and styles
O‘zgarishni kuzatish: ~watch~ | Отслеживание изменений: ~watch~ | Watching for changes: ~watch~
Amaliyot: vazifalar ro‘yxati | Практика: список задач | Practice: a to-do list
# Komponentlar | Компоненты | Components :: Ilovani qayta ishlatiladigan bo‘laklarga ajratish | Разделить приложение на повторно используемые части | Split an app into reusable parts
Ma’lumot uzatish: ~defineProps~ | Передача данных: ~defineProps~ | Passing data: ~defineProps~
Yuqoriga xabar berish: ~defineEmits~ | Сообщения наверх: ~defineEmits~ | Sending events up: ~defineEmits~
~v-model~ komponentda: ~defineModel~ | ~v-model~ в компоненте: ~defineModel~ | ~v-model~ on a component: ~defineModel~
Slotlar | Слоты | Slots
Hayot sikli: ~onMounted~, ~onUnmounted~ | Жизненный цикл: ~onMounted~, ~onUnmounted~ | Lifecycle: ~onMounted~, ~onUnmounted~
Composable: umumiy mantiqni ajratish | Composables: вынос общей логики | Composables: sharing logic
Amaliyot: kurslar katalogi | Практика: каталог курсов | Practice: a course catalogue
# Ilova va loyiha | Приложение и проект | The app and the project :: To‘liq ilovani internetga chiqarish | Выпустить готовое приложение | Take a finished app live
Vue Router: sahifalar va manzil | Vue Router: страницы и адреса | Vue Router: pages and addresses
Himoyalangan sahifa va login | Защищённая страница и вход | Protected pages and login
Pinia: umumiy ma’lumot ombori | Pinia: общее хранилище данных | Pinia: a shared data store
API’dan ma’lumot olish, yuklanish va xato | Данные из API, загрузка и ошибки | Fetching from an API, loading and errors
Test: Vitest va Vue Test Utils | Тесты: Vitest и Vue Test Utils | Testing: Vitest and Vue Test Utils
Loyihani yig‘ish va internetga chiqarish | Сборка и публикация | Building and deploying
Loyiha himoyasi | Защита проекта | Project demo
! O‘quv markazi uchun kurslar ilovasi | Приложение с курсами для учебного центра | A course app for a learning centre
- Kurslar ro‘yxati va sahifasi | Список и страница курса | Course list and course page
- Qidiruv va filtr | Поиск и фильтр | Search and filter
- Login va shaxsiy sahifa | Вход и личная страница | Login and a personal page
- Kursga yozilish formasi | Форма записи на курс | An enrolment form
- API bilan ulangan | Подключение к API | Connected to an API
- Test va internetdagi havola | Тесты и ссылка в интернете | Tests and a live link
? Direktivalar | Директивы | Directives
? ~ref~ va ~computed~ | ~ref~ и ~computed~ | ~ref~ and ~computed~
? Formalar | Формы | Forms
? Props va hodisalar | Props и события | Props and events
? Composable yozish | Свой composable | A custom composable
? Vue Router
? Pinia
? Loyihani chiqarish | Публикация проекта | Shipping the project
@ nextjs
# Sahifa va manzil | Страницы и адреса | Pages and routes :: App Router’da sayt qurish | Построить сайт на App Router | Build a site with the App Router
Next.js nima, ~create-next-app~ | Что такое Next.js, ~create-next-app~ | What Next.js is, ~create-next-app~
~app~ papkasi: ~page.tsx~, ~layout.tsx~ | Папка ~app~: ~page.tsx~, ~layout.tsx~ | The ~app~ folder: ~page.tsx~, ~layout.tsx~
~<Link>~ va sahifalar orasida o‘tish | ~<Link>~ и переходы | ~<Link>~ and navigation
O‘zgaruvchan manzil: ~[id]~ | Динамические адреса: ~[id]~ | Dynamic routes: ~[id]~
~loading.tsx~, ~error.tsx~, ~not-found.tsx~
Shrift va rasm: ~next/font~, ~next/image~ | Шрифты и изображения: ~next/font~, ~next/image~ | Fonts and images: ~next/font~, ~next/image~
Amaliyot: blog sahifalari | Практика: страницы блога | Practice: blog pages
# Server va ma’lumot | Сервер и данные | Server and data :: Ma’lumotni serverda olish va saqlash | Получать и сохранять данные на сервере | Read and save data on the server
Server va client komponentlar | Серверные и клиентские компоненты | Server and client components
Serverda ma’lumot olish | Получение данных на сервере | Fetching on the server
Kesh va yangilash: ~revalidate~ | Кеш и обновление: ~revalidate~ | Caching and refreshing: ~revalidate~
~Suspense~ va bo‘lib yuborish | ~Suspense~ и потоковая отдача | ~Suspense~ and streaming
Server Actions va formalar | Server Actions и формы | Server Actions and forms
Route Handlers: o‘z API’ingiz | Route Handlers: собственный API | Route Handlers: your own API
Amaliyot: bazaga ulangan ro‘yxat | Практика: список из базы | Practice: a database-backed list
# Tayyor mahsulot | Готовый продукт | A finished product :: Loyihani internetga chiqarish | Выпустить проект в интернет | Take the project live
Login va himoyalangan sahifalar | Вход и защищённые страницы | Login and protected pages
SEO: ~metadata~, ~sitemap~ | SEO: ~metadata~, ~sitemap~ | SEO: ~metadata~, ~sitemap~
Bir necha tilli sayt | Многоязычный сайт | A multilingual site
Tezlikni o‘lchash: Lighthouse | Измерение скорости: Lighthouse | Measuring speed: Lighthouse
Muhit sozlamalari: ~.env~ | Переменные окружения: ~.env~ | Environment settings: ~.env~
Vercel yoki o‘z serverga chiqarish | Публикация на Vercel или своём сервере | Deploying to Vercel or your own server
Loyiha himoyasi | Защита проекта | Project demo
! Bazaga ulangan blog | Блог с базой данных | A blog with a database
- Maqolalar ro‘yxati va sahifasi | Список и страница статьи | Article list and article page
- Login va yozish formasi | Вход и форма публикации | Login and a writing form
- PostgreSQL’da saqlash | Хранение в PostgreSQL | Stored in PostgreSQL
- SEO teglari | SEO-теги | SEO tags
- Internetdagi havola | Ссылка в интернете | A live link
? Sahifa va ~layout~ | Страницы и ~layout~ | Pages and ~layout~
? O‘zgaruvchan manzil | Динамические адреса | Dynamic routes
? Server va client farqi | Отличие сервера и клиента | Server versus client
? Ma’lumot va kesh | Данные и кеш | Data and caching
? Server Actions | Server Actions | Server Actions
? SEO | SEO | SEO
? Internetga chiqarish | Публикация | Deployment
@ tailwind
# Klasslar bilan ishlash | Работа с классами | Working with classes :: Maketni tez yig‘ish | Быстро собирать макет | Put a layout together quickly
O‘rnatish va utility-first g‘oyasi | Установка и идея utility-first | Installing it and the utility-first idea
Rang va shrift: ~bg-~, ~text-~, ~font-~ | Цвет и шрифт: ~bg-~, ~text-~, ~font-~ | Colour and type: ~bg-~, ~text-~, ~font-~
Oraliq va o‘lcham: ~p-4~, ~mx-auto~, ~w-full~ | Отступы и размеры: ~p-4~, ~mx-auto~, ~w-full~ | Spacing and size: ~p-4~, ~mx-auto~, ~w-full~
Flexbox: ~flex~, ~items-center~, ~gap-4~ | Flexbox: ~flex~, ~items-center~, ~gap-4~ | Flexbox: ~flex~, ~items-center~, ~gap-4~
Grid: ~grid-cols-3~, ~col-span-2~ | Grid: ~grid-cols-3~, ~col-span-2~ | Grid: ~grid-cols-3~, ~col-span-2~
Har xil ekran: ~sm:~, ~md:~, ~lg:~ | Разные экраны: ~sm:~, ~md:~, ~lg:~ | Screen sizes: ~sm:~, ~md:~, ~lg:~
Amaliyot: narxlar jadvali | Практика: таблица тарифов | Practice: a pricing table
# Dizayn tizimi | Дизайн-система | A design system :: Bir xil ko‘rinishdagi to‘liq sahifa | Цельная страница в едином стиле | A complete, consistent page
Holatlar: ~hover:~, ~focus:~, ~group~ | Состояния: ~hover:~, ~focus:~, ~group~ | States: ~hover:~, ~focus:~, ~group~
Tungi rejim: ~dark:~ | Тёмная тема: ~dark:~ | Dark mode: ~dark:~
O‘z ranglari: ~@theme~ | Свои цвета: ~@theme~ | Your own colours: ~@theme~
Soya, o‘tish va animatsiya | Тени, переходы и анимация | Shadows, transitions and animation
React komponentida takrorni yo‘qotish | Компоненты React вместо повторов | React components instead of repetition
Yakuniy sahifani yig‘ish | Сборка итоговой страницы | Building the final page
Tekshirish va internetga chiqarish | Проверка и публикация | Checking and deploying
! Mahsulot uchun landing sahifa | Лендинг для продукта | A product landing page
- O‘z rang va shriftlari | Свои цвета и шрифты | Own colours and fonts
- Uch xil ekranga mos | Три размера экрана | Fits three screen sizes
- Tungi rejim | Тёмная тема | Dark mode
- Qayta ishlatiladigan tugma va karta | Кнопка и карточка для повторного использования | A reusable button and card
? Rang, shrift va oraliq | Цвет, шрифт и отступы | Colour, type and spacing
? ~flex~ va ~grid~ | ~flex~ и ~grid~ | ~flex~ and ~grid~
? Har xil ekran | Разные экраны | Screen sizes
? ~hover~ va ~dark~ | ~hover~ и ~dark~ | ~hover~ and ~dark~
? O‘z mavzusi: ~@theme~ | Своя тема: ~@theme~ | A custom ~@theme~
? To‘liq sahifa | Готовая страница | A complete page
`;
