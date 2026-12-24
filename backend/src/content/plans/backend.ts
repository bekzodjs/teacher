/** Yozilish tartibi: parse-plans.ts */
export const BACKEND_PLANS = `
@ node
# Node.js muhiti | Среда Node.js | The Node.js runtime :: JavaScript’ni brauzersiz ishlatish | Запускать JavaScript без браузера | Run JavaScript outside the browser
Node.js nima, o‘rnatish va ~node fayl.js~ | Что такое Node.js, установка и ~node file.js~ | What Node.js is, installing it and ~node file.js~
Modullar: ~import~, ~export~, ~require~ | Модули: ~import~, ~export~, ~require~ | Modules: ~import~, ~export~, ~require~
npm: ~package.json~, ~npm install~ | npm: ~package.json~, ~npm install~ | npm: ~package.json~, ~npm install~
Fayllar: ~fs/promises~, ~path~ | Файлы: ~fs/promises~, ~path~ | Files: ~fs/promises~, ~path~
Event loop va asinxron kod | Event loop и асинхронный код | The event loop and async code
Hodisalar va oqimlar: ~EventEmitter~, ~stream~ | События и потоки: ~EventEmitter~, ~stream~ | Events and streams: ~EventEmitter~, ~stream~
Amaliyot: terminalda ishlaydigan yordamchi | Практика: утилита для терминала | Practice: a command-line tool
# Server va API | Сервер и API | Server and API :: Birinchi REST API’ni yozish | Написать первый REST API | Write a first REST API
~http~ moduli: birinchi server | Модуль ~http~: первый сервер | The ~http~ module: a first server
HTTP metodlari va status kodlari | HTTP-методы и коды ответа | HTTP methods and status codes
Express: ~app.get()~, ~app.post()~ | Express: ~app.get()~, ~app.post()~ | Express: ~app.get()~, ~app.post()~
Middleware va JSON | Middleware и JSON | Middleware and JSON
To‘liq CRUD | Полный CRUD | A full CRUD
Tekshirish va xatolarni qaytarish | Валидация и обработка ошибок | Validation and error handling
Amaliyot: kitoblar API’si, Postman | Практика: API книг, Postman | Practice: a books API, Postman
# Baza va xavfsizlik | База данных и безопасность | Database and security :: API’ni bazaga ulash va himoyalash | Подключить API к базе и защитить его | Connect the API to a database and protect it
PostgreSQL’ga ulanish: ~pg~ | Подключение к PostgreSQL: ~pg~ | Connecting to PostgreSQL: ~pg~
Parametrli so‘rovlar va SQL injection | Параметризованные запросы и SQL-инъекции | Parameterised queries and SQL injection
Muhit sozlamalari: ~.env~ | Переменные окружения: ~.env~ | Environment settings: ~.env~
Ro‘yxatdan o‘tish va parolni hashlash | Регистрация и хеширование пароля | Sign-up and password hashing
Login: JWT va cookie | Вход: JWT и cookie | Login: JWT and cookies
Rollar, CORS va so‘rov chegarasi | Роли, CORS и ограничение запросов | Roles, CORS and rate limiting
Amaliyot: foydalanuvchili API | Практика: API с пользователями | Practice: an API with users
# Tayyor loyiha | Готовый проект | A finished project :: Loyihani serverda ishga tushirish | Запустить проект на сервере | Get the project running on a server
Fayl yuklash | Загрузка файлов | File uploads
Loglar va xatoni topish | Логи и поиск ошибок | Logs and debugging
Test: ~node:test~, Supertest | Тесты: ~node:test~, Supertest | Tests: ~node:test~, Supertest
Loyihani qatlamlarga bo‘lish | Разделение проекта на слои | Splitting a project into layers
API hujjati: Swagger | Документация API: Swagger | API docs: Swagger
Docker va serverga chiqarish | Docker и публикация на сервере | Docker and deployment
Loyiha himoyasi | Защита проекта | Project demo
! Onlayn do‘kon API’si | API интернет-магазина | An online shop API
- Express va PostgreSQL | Express и PostgreSQL | Express and PostgreSQL
- Mahsulot va buyurtma CRUD | CRUD товаров и заказов | Product and order CRUD
- JWT bilan login va rollar | Вход по JWT и роли | JWT login and roles
- Rasm yuklash | Загрузка изображений | Image uploads
- Testlar va Swagger | Тесты и Swagger | Tests and Swagger
- Serverga chiqarish | Публикация на сервере | Deployed to a server
? Modul va npm | Модули и npm | Modules and npm
? Fayl bilan ishlash | Работа с файлами | Working with files
? Birinchi server | Первый сервер | A first server
? CRUD API | CRUD API | A CRUD API
? PostgreSQL’ga ulanish | Подключение к PostgreSQL | Connecting to PostgreSQL
? Login va JWT | Вход и JWT | Login and JWT
? API himoyasi | Защита API | Securing the API
? Test yozish | Написание тестов | Writing tests
? Serverga chiqarish | Публикация | Deployment
@ nestjs
# Asosiy qismlar | Основные части | The building blocks :: NestJS loyihasi tuzilishini tushunish | Понять устройство проекта на NestJS | Understand how a NestJS project fits together
~nest new~ va loyiha tuzilishi | ~nest new~ и структура проекта | ~nest new~ and project structure
Controller: ~@Get()~, ~@Post()~ | Контроллеры: ~@Get()~, ~@Post()~ | Controllers: ~@Get()~, ~@Post()~
Service va dependency injection | Сервисы и внедрение зависимостей | Services and dependency injection
Module: loyihani bo‘laklash | Модули: разделение проекта | Modules: splitting the project
~@Param()~, ~@Query()~, ~@Body()~
DTO va ~ValidationPipe~ | DTO и ~ValidationPipe~ | DTOs and ~ValidationPipe~
Amaliyot: xotiradagi CRUD | Практика: CRUD в памяти | Practice: an in-memory CRUD
# Baza va login | База и вход | Database and login :: Ma’lumotni saqlash va himoyalash | Хранить и защищать данные | Store data and protect it
~ConfigModule~ va ~.env~ | ~ConfigModule~ и ~.env~ | ~ConfigModule~ and ~.env~
TypeORM va PostgreSQL ulash | Подключение TypeORM и PostgreSQL | Connecting TypeORM and PostgreSQL
Entity va repository | Entity и repository | Entities and repositories
Bog‘lanishlar: ~@OneToMany()~, ~@ManyToOne()~ | Связи: ~@OneToMany()~, ~@ManyToOne()~ | Relations: ~@OneToMany()~, ~@ManyToOne()~
Migratsiyalar | Миграции | Migrations
Login: JWT va ~Guard~ | Вход: JWT и ~Guard~ | Login: JWT and a ~Guard~
Rollar va o‘z dekoratori | Роли и собственный декоратор | Roles and a custom decorator
# Ishchi loyiha | Рабочий проект | Production project :: Ishonchli backend topshirish | Сдать надёжный backend | Deliver a dependable backend
Exception filter va xato javoblari | Exception filter и ответы об ошибках | Exception filters and error responses
Interceptor va middleware | Interceptor и middleware | Interceptors and middleware
Swagger hujjati | Документация Swagger | Swagger documentation
Unit test: ~Test.createTestingModule()~ | Unit-тесты: ~Test.createTestingModule()~ | Unit tests: ~Test.createTestingModule()~
E2E test: Supertest | E2E-тесты: Supertest | E2E tests: Supertest
Docker va serverga chiqarish | Docker и публикация | Docker and deployment
Loyiha himoyasi | Защита проекта | Project demo
! O‘quv markaz backend’i | Backend учебного центра | A learning centre backend
- O‘quvchi, guruh va to‘lov modullari | Модули учеников, групп и оплат | Student, group and payment modules
- PostgreSQL va migratsiyalar | PostgreSQL и миграции | PostgreSQL and migrations
- JWT login va rollar | Вход по JWT и роли | JWT login and roles
- DTO bilan tekshirish | Проверка через DTO | DTO validation
- Swagger va testlar | Swagger и тесты | Swagger and tests
- Docker orqali ishga tushirish | Запуск через Docker | Runs in Docker
? Controller va service | Контроллеры и сервисы | Controllers and services
? Modullar | Модули | Modules
? DTO tekshiruvi | Проверка DTO | DTO validation
? TypeORM va bog‘lanishlar | TypeORM и связи | TypeORM and relations
? Migratsiya | Миграции | Migrations
? JWT va rollar | JWT и роли | JWT and roles
? Test yozish | Написание тестов | Writing tests
? Serverga chiqarish | Публикация | Deployment
@ express
# Express asoslari | Основы Express | Express basics :: Ishlaydigan REST API yozish | Написать работающий REST API | Write a working REST API
O‘rnatish va birinchi server | Установка и первый сервер | Installation and a first server
Route va parametrlar: ~req.params~, ~req.query~ | Маршруты и параметры: ~req.params~, ~req.query~ | Routes and parameters: ~req.params~, ~req.query~
~express.json()~ va ~req.body~ | ~express.json()~ и ~req.body~ | ~express.json()~ and ~req.body~
Middleware tartibi va ~next()~ | Порядок middleware и ~next()~ | Middleware order and ~next()~
~express.Router()~: fayllarga bo‘lish | ~express.Router()~: разделение на файлы | ~express.Router()~: splitting into files
Statik fayllar: ~express.static()~ | Статические файлы: ~express.static()~ | Static files: ~express.static()~
Amaliyot: vazifalar API’si | Практика: API задач | Practice: a tasks API
# Haqiqiy API | Настоящий API | A real API :: Bazali va himoyalangan API | API с базой и защитой | An API with a database and protection
PostgreSQL ulash | Подключение PostgreSQL | Connecting PostgreSQL
Ma’lumotni tekshirish | Валидация данных | Validating input
Xatolar uchun yagona middleware | Единый middleware для ошибок | One middleware for errors
Login: parol hash va JWT | Вход: хеш пароля и JWT | Login: password hashes and JWT
Himoya: ~helmet~, ~cors~, so‘rov chegarasi | Защита: ~helmet~, ~cors~, лимит запросов | Security: ~helmet~, ~cors~, rate limits
Test: Supertest | Тесты: Supertest | Tests: Supertest
Serverga chiqarish va loyiha himoyasi | Публикация и защита проекта | Deployment and project demo
! Blog API’si | API блога | A blog API
- Maqola va izohlar uchun CRUD | CRUD статей и комментариев | CRUD for posts and comments
- PostgreSQL | PostgreSQL | PostgreSQL
- Ro‘yxatdan o‘tish va login | Регистрация и вход | Sign-up and login
- Sahifalash va qidiruv | Пагинация и поиск | Pagination and search
- Test va internetdagi manzil | Тесты и адрес в интернете | Tests and a live address
? Route va parametrlar | Маршруты и параметры | Routes and parameters
? Middleware | Middleware | Middleware
? Router bilan bo‘lish | Разделение через Router | Splitting with Router
? Bazaga ulash | Подключение базы | Connecting a database
? Xatolarni boshqarish | Обработка ошибок | Error handling
? Login | Вход | Login
? Serverga chiqarish | Публикация | Deployment
@ postgresql
# SQL asoslari | Основы SQL | SQL basics :: Jadval yaratish va undan ma’lumot olish | Создать таблицу и получать из неё данные | Create a table and read data from it
Baza nima, o‘rnatish, ~psql~ va pgAdmin | Что такое база, установка, ~psql~ и pgAdmin | What a database is, installing it, ~psql~ and pgAdmin
Jadval va turlar: ~CREATE TABLE~ | Таблицы и типы: ~CREATE TABLE~ | Tables and types: ~CREATE TABLE~
~INSERT~, ~UPDATE~, ~DELETE~
~SELECT~, ~WHERE~, ~ORDER BY~, ~LIMIT~
Shartlar: ~AND~, ~IN~, ~BETWEEN~, ~ILIKE~ | Условия: ~AND~, ~IN~, ~BETWEEN~, ~ILIKE~ | Conditions: ~AND~, ~IN~, ~BETWEEN~, ~ILIKE~
~NULL~, ~COALESCE~, ~CASE~
Amaliyot: maktab bazasi | Практика: база школы | Practice: a school database
# Bog‘lanish va hisobot | Связи и отчёты | Relations and reports :: Bir nechta jadvaldan hisobot chiqarish | Собирать отчёт из нескольких таблиц | Build a report from several tables
Kalitlar: ~PRIMARY KEY~, ~FOREIGN KEY~ | Ключи: ~PRIMARY KEY~, ~FOREIGN KEY~ | Keys: ~PRIMARY KEY~, ~FOREIGN KEY~
Cheklovlar: ~UNIQUE~, ~CHECK~, ~NOT NULL~ | Ограничения: ~UNIQUE~, ~CHECK~, ~NOT NULL~ | Constraints: ~UNIQUE~, ~CHECK~, ~NOT NULL~
~INNER JOIN~, ~LEFT JOIN~
~COUNT~, ~SUM~, ~AVG~, ~GROUP BY~, ~HAVING~
Subquery va ~WITH~ | Подзапросы и ~WITH~ | Subqueries and ~WITH~
Bazani loyihalash: normallashtirish | Проектирование базы: нормализация | Database design: normalisation
Amaliyot: sotuv hisoboti | Практика: отчёт о продажах | Practice: a sales report
# Ishonchlilik va tezlik | Надёжность и скорость | Reliability and speed :: Bazani haqiqiy loyihada ishlatish | Использовать базу в реальном проекте | Use the database in a real project
View va funksiyalar | Представления и функции | Views and functions
Tranzaksiya: ~BEGIN~, ~COMMIT~, ~ROLLBACK~ | Транзакции: ~BEGIN~, ~COMMIT~, ~ROLLBACK~ | Transactions: ~BEGIN~, ~COMMIT~, ~ROLLBACK~
Indeks va ~EXPLAIN ANALYZE~ | Индексы и ~EXPLAIN ANALYZE~ | Indexes and ~EXPLAIN ANALYZE~
~JSONB~ va window funksiyalar | ~JSONB~ и оконные функции | ~JSONB~ and window functions
Foydalanuvchilar va huquqlar: ~GRANT~ | Пользователи и права: ~GRANT~ | Users and permissions: ~GRANT~
Zaxira: ~pg_dump~, ~pg_restore~ | Резервная копия: ~pg_dump~, ~pg_restore~ | Backups: ~pg_dump~, ~pg_restore~
Loyiha himoyasi | Защита проекта | Project demo
! O‘quv markaz bazasi | База учебного центра | A learning centre database
- Kamida 6 ta bog‘langan jadval | Не менее 6 связанных таблиц | At least 6 related tables
- Kalit va cheklovlar | Ключи и ограничения | Keys and constraints
- 5 ta foydali hisobot | 5 полезных отчётов | 5 useful reports
- To‘lov uchun tranzaksiya | Транзакция для оплаты | A transaction for payments
- Indeks va zaxira nusxa | Индексы и резервная копия | Indexes and a backup
? Jadval yaratish | Создание таблиц | Creating tables
? ~SELECT~ va filtr | ~SELECT~ и фильтры | ~SELECT~ and filters
? ~JOIN~
? ~GROUP BY~ hisoboti | Отчёт с ~GROUP BY~ | A ~GROUP BY~ report
? Bazani loyihalash | Проектирование базы | Designing a database
? Tranzaksiya | Транзакции | Transactions
? Indeks | Индексы | Indexes
? Zaxira va tiklash | Копия и восстановление | Backup and restore
@ docker
# Docker asoslari | Основы Docker | Docker basics :: Tayyor image’dan container ishga tushirish | Запускать контейнеры из готовых образов | Run containers from ready-made images
Docker nima? Virtual Machine va Docker farqi | Что такое Docker? Отличие от виртуальной машины | What is Docker? Virtual machines versus Docker
Docker o‘rnatish, Docker Desktop | Установка Docker, Docker Desktop | Installing Docker, Docker Desktop
Image va Container tushunchalari | Понятия образа и контейнера | Images and containers
~docker run~, ~docker ps~, ~docker stop~
~docker pull~, ~docker images~, ~docker rm~
Port mapping va container bilan ishlash | Проброс портов и работа с контейнером | Port mapping and working with a container
Takrorlash va amaliy mashqlar | Повторение и практика | Review and practice
# Dockerfile va Images | Dockerfile и образы | Dockerfile and images :: O‘z Docker image’ingizni yaratishni o‘rganish | Научиться создавать собственный образ | Learn to build your own image
Dockerfile nima? | Что такое Dockerfile? | What is a Dockerfile?
~FROM~, ~WORKDIR~, ~COPY~
~RUN~, ~CMD~, ~ENTRYPOINT~
~EXPOSE~, ~ENV~
Docker image build qilish | Сборка образа | Building an image
~.dockerignore~ va image optimizatsiyasi | ~.dockerignore~ и оптимизация образа | ~.dockerignore~ and smaller images
Node.js yoki Python app’ni Docker’ga joylash | Приложение на Node.js или Python в Docker | Putting a Node.js or Python app in Docker
# Docker Compose va Database | Docker Compose и база данных | Docker Compose and databases :: Bir nechta container bilan ishlash | Работать с несколькими контейнерами | Work with several containers
Docker Network | Сети Docker | Docker networks
Docker Volume | Тома Docker | Docker volumes
Bind Mount | Bind mount | Bind mounts
Docker Compose asoslari | Основы Docker Compose | Docker Compose basics
Compose orqali PostgreSQL | PostgreSQL через Compose | PostgreSQL with Compose
Backend + Database ulash | Связка backend и базы | Connecting backend and database
Loyihani Compose orqali ishga tushirish | Запуск проекта через Compose | Running the project with Compose
# Advanced Docker | Продвинутый Docker | Advanced Docker :: Docker’ni real ish jarayonida qo‘llash | Применять Docker в реальной работе | Use Docker in real work
Docker Hub
Image push va pull | Отправка и загрузка образов | Pushing and pulling images
Multi-stage builds | Многоэтапная сборка | Multi-stage builds
~docker logs~ va ~docker inspect~ | ~docker logs~ и ~docker inspect~ | ~docker logs~ and ~docker inspect~
Container resource limit | Ограничение ресурсов контейнера | Container resource limits
Docker security asoslari | Основы безопасности Docker | Docker security basics
Docker Compose bilan to‘liq loyiha | Полный проект на Docker Compose | A full project with Docker Compose
Loyihani serverga deploy qilish | Развёртывание проекта на сервере | Deploying the project to a server
Yakuniy loyiha va takrorlash | Итоговый проект и повторение | Final project and review
! Docker’dagi to‘liq backend | Полный backend в Docker | A complete backend in Docker
- Node.js Backend | Backend на Node.js | A Node.js backend
- PostgreSQL Database | База PostgreSQL | A PostgreSQL database
- Dockerfile
- Docker Compose
- Volume
- Network
- Environment Variables | Переменные окружения | Environment variables
- Docker Hub’ga image yuklash | Загрузка образа в Docker Hub | An image pushed to Docker Hub
? Docker nima va qanday ishlashini tushunish | Понимать, что такое Docker и как он работает | Understand what Docker is and how it works
? Docker o‘rnatish | Установить Docker | Install Docker
? Container va Image bilan ishlash | Работать с контейнерами и образами | Work with containers and images
? Docker komandalarini o‘rganish | Освоить команды Docker | Learn the Docker commands
? Dockerfile yozish | Написать Dockerfile | Write a Dockerfile
? O‘z image’ingizni yaratish | Создать свой образ | Build your own image
? Node.js loyihani Docker’ga joylash | Поместить проект Node.js в Docker | Put a Node.js project in Docker
? Docker Network va Volume | Сети и тома Docker | Docker networks and volumes
? Docker Compose
? PostgreSQL bilan ishlash | Работать с PostgreSQL | Work with PostgreSQL
? Backend + Database loyihasi | Проект backend и база | Backend and database project
? Docker Hub
? Multi-stage build | Многоэтапная сборка | Multi-stage build
? Security va optimizatsiya | Безопасность и оптимизация | Security and optimisation
? Yakuniy loyiha va deploy | Итоговый проект и развёртывание | Final project and deployment
@ git
# Git asoslari | Основы Git | Git basics :: Kod tarixini saqlash va orqaga qaytish | Хранить историю кода и возвращаться назад | Keep a history of code and go back in it
Versiya nazorati nima, o‘rnatish, ~git config~ | Что такое контроль версий, установка, ~git config~ | What version control is, installation, ~git config~
~git init~, ~git status~, ~git add~, ~git commit~
Tarix: ~git log~, ~git diff~ | История: ~git log~, ~git diff~ | History: ~git log~, ~git diff~
Orqaga qaytish: ~git restore~, ~git revert~ | Отмена изменений: ~git restore~, ~git revert~ | Undoing: ~git restore~, ~git revert~
~.gitignore~ va yaxshi commit yozish | ~.gitignore~ и хорошие сообщения коммитов | ~.gitignore~ and good commit messages
Branch: ~git switch~, ~git merge~ | Ветки: ~git switch~, ~git merge~ | Branches: ~git switch~, ~git merge~
Amaliyot: konfliktni hal qilish | Практика: разрешение конфликта | Practice: resolving a conflict
# GitHub va jamoa | GitHub и команда | GitHub and teamwork :: Jamoada tartibli ishlash | Аккуратно работать в команде | Work tidily in a team
Repozitoriy: ~git remote~, ~git push~ | Репозиторий: ~git remote~, ~git push~ | A repository: ~git remote~, ~git push~
~git clone~, ~git pull~, ~git fetch~
Pull Request va kod ko‘rigi | Pull Request и ревью кода | Pull requests and code review
Issue va loyiha doskasi | Issues и доска проекта | Issues and project boards
~git rebase~, ~git stash~, ~git tag~
GitHub Actions: testni avtomatik ishlatish | GitHub Actions: автоматический запуск тестов | GitHub Actions: running tests automatically
README, GitHub Pages va yakuniy ish | README, GitHub Pages и итоговая работа | README, GitHub Pages and final work
! Jamoaviy GitHub loyihasi | Командный проект на GitHub | A team project on GitHub
- Tushunarli commitlar tarixi | Понятная история коммитов | A clear commit history
- Har vazifa alohida branch’da | Каждая задача в своей ветке | A branch for every task
- Kamida 3 ta Pull Request | Не менее 3 Pull Request | At least 3 pull requests
- Hal qilingan konflikt | Разрешённый конфликт | A resolved conflict
- README va GitHub Pages | README и GitHub Pages | README and GitHub Pages
? Commit qilish | Делать коммиты | Making commits
? Tarixni o‘qish | Читать историю | Reading history
? O‘zgarishni qaytarish | Отменять изменения | Undoing changes
? Branch va merge | Ветки и слияние | Branching and merging
? Konfliktni hal qilish | Разрешать конфликты | Resolving conflicts
? Pull Request ochish | Открывать Pull Request | Opening a pull request
? GitHub Actions | GitHub Actions | GitHub Actions
`;
