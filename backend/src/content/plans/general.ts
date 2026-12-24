/** Yozilish tartibi: parse-plans.ts */
export const GENERAL_PLANS = `
@ python
# Python asoslari | Основы Python | Python basics :: Birinchi dasturlarni yozish | Написать первые программы | Write the first programs
O‘rnatish, ~print()~ va ~input()~ | Установка, ~print()~ и ~input()~ | Installation, ~print()~ and ~input()~
O‘zgaruvchi va turlar: ~int~, ~float~, ~str~ | Переменные и типы: ~int~, ~float~, ~str~ | Variables and types: ~int~, ~float~, ~str~
Arifmetik amallar: ~//~, ~%~, ~**~ | Арифметика: ~//~, ~%~, ~**~ | Arithmetic: ~//~, ~%~, ~**~
Shart: ~if~, ~elif~, ~else~ | Условия: ~if~, ~elif~, ~else~ | Conditions: ~if~, ~elif~, ~else~
~while~ sikli | Цикл ~while~ | The ~while~ loop
~for~ va ~range()~ | ~for~ и ~range()~ | ~for~ and ~range()~
Amaliyot: ko‘paytirish jadvali | Практика: таблица умножения | Practice: a multiplication table
# Ma’lumot tuzilmalari | Структуры данных | Data structures :: Ko‘p ma’lumotni tartibli saqlash | Хранить много данных в порядке | Keep a lot of data in order
Satrlar: indeks, kesim, metodlar | Строки: индексы, срезы, методы | Strings: indexes, slices, methods
Ro‘yxat: ~append()~, ~sort()~ | Списки: ~append()~, ~sort()~ | Lists: ~append()~, ~sort()~
~tuple~ va ~set~ | ~tuple~ и ~set~ | ~tuple~ and ~set~
Lug‘at: ~dict~, ~get()~, ~items()~ | Словари: ~dict~, ~get()~, ~items()~ | Dictionaries: ~dict~, ~get()~, ~items()~
List comprehension | Генераторы списков | List comprehensions
Ichma-ich ma’lumotlar | Вложенные данные | Nested data
Amaliyot: telefon daftari | Практика: телефонная книга | Practice: a phone book
# Funksiyalar va fayllar | Функции и файлы | Functions and files :: Kodni bo‘laklash va natijani saqlash | Делить код на части и сохранять результат | Split code up and save results
Funksiya: ~def~ va ~return~ | Функции: ~def~ и ~return~ | Functions: ~def~ and ~return~
Parametrlar: ~*args~, ~**kwargs~ | Параметры: ~*args~, ~**kwargs~ | Parameters: ~*args~, ~**kwargs~
~lambda~, ~map()~, ~sorted(key=...)~
Fayl bilan ishlash: ~with open()~ | Работа с файлами: ~with open()~ | Files: ~with open()~
Xatolar: ~try~, ~except~, ~finally~ | Исключения: ~try~, ~except~, ~finally~ | Exceptions: ~try~, ~except~, ~finally~
Modul, ~pip~ va virtual muhit | Модули, ~pip~ и виртуальное окружение | Modules, ~pip~ and virtual environments
Amaliyot: xarajatlar daftari | Практика: учёт расходов | Practice: an expense tracker
# Obyektga yo‘naltirilgan dasturlash | Объектно-ориентированное программирование | Object-oriented programming :: O‘z sinflarini loyihalash | Проектировать собственные классы | Design your own classes
Sinf va obyekt: ~__init__~, ~self~ | Классы и объекты: ~__init__~, ~self~ | Classes and objects: ~__init__~, ~self~
Metod va xossalar | Методы и свойства | Methods and properties
Vorislik: ~super()~ | Наследование: ~super()~ | Inheritance: ~super()~
Inkapsulyatsiya: ~@property~ | Инкапсуляция: ~@property~ | Encapsulation: ~@property~
Maxsus metodlar: ~__str__~, ~__len__~ | Специальные методы: ~__str__~, ~__len__~ | Special methods: ~__str__~, ~__len__~
~@dataclass~ va tur izohlari | ~@dataclass~ и аннотации типов | ~@dataclass~ and type hints
Amaliyot: bank hisobi | Практика: банковский счёт | Practice: a bank account
# Kutubxona va ma’lumot | Библиотеки и данные | Libraries and data :: Tashqi manba va jadval bilan ishlash | Работать с внешними источниками и таблицами | Work with outside sources and tables
~datetime~, ~random~, ~collections~
JSON va CSV | JSON и CSV | JSON and CSV
API: ~requests~ | API: ~requests~ | APIs: ~requests~
Baza: ~sqlite3~ | База данных: ~sqlite3~ | Databases: ~sqlite3~
Jadval tahlili: ~pandas~ | Анализ таблиц: ~pandas~ | Table analysis: ~pandas~
Grafik chizish: ~matplotlib~ | Графики: ~matplotlib~ | Charts: ~matplotlib~
Amaliyot: ob-havo hisoboti | Практика: отчёт о погоде | Practice: a weather report
# Algoritm va loyiha | Алгоритмы и проект | Algorithms and the project :: Mustaqil loyihani topshirish | Сдать самостоятельный проект | Deliver an independent project
Qidiruv va saralash algoritmlari | Алгоритмы поиска и сортировки | Searching and sorting
Rekursiya | Рекурсия | Recursion
Generator va dekorator | Генераторы и декораторы | Generators and decorators
Test: ~pytest~ | Тесты: ~pytest~ | Tests: ~pytest~
Loyiha rejasi va tuzilishi | План и структура проекта | Planning and structuring a project
Loyihani yozish | Разработка проекта | Building the project
Loyiha himoyasi | Защита проекта | Project demo
! O‘quvchilar natijalari dasturi | Программа учёта результатов учеников | A student results app
- Sinflar yordamida yozilgan tuzilma | Структура на классах | Built with classes
- Ma’lumot ~sqlite3~ bazasida | Данные в базе ~sqlite3~ | Data kept in ~sqlite3~
- CSV’dan o‘qish va hisobot | Чтение CSV и отчёт | CSV import and a report
- Natijalar grafigi | График результатов | A results chart
- Testlar va README | Тесты и README | Tests and a README
? Shart va sikllar | Условия и циклы | Conditions and loops
? Ro‘yxat va lug‘at | Списки и словари | Lists and dictionaries
? Funksiyalar | Функции | Functions
? Fayl va xatolar | Файлы и исключения | Files and exceptions
? Sinf va obyekt | Классы и объекты | Classes and objects
? API bilan ishlash | Работа с API | Working with APIs
? Ma’lumot tahlili | Анализ данных | Data analysis
? Test yozish | Написание тестов | Writing tests
? O‘z loyihasi | Собственный проект | A project of one’s own
@ flutter
# Dart tili | Язык Dart | The Dart language :: Dart’da erkin yozish | Свободно писать на Dart | Write Dart with confidence
Flutter va Dart o‘rnatish, emulator | Установка Flutter и Dart, эмулятор | Installing Flutter and Dart, the emulator
O‘zgaruvchilar: ~var~, ~final~, ~const~ | Переменные: ~var~, ~final~, ~const~ | Variables: ~var~, ~final~, ~const~
Null safety: ~?~, ~??~, ~!~ | Null safety: ~?~, ~??~, ~!~ | Null safety: ~?~, ~??~, ~!~
Shart, sikl va funksiya | Условия, циклы и функции | Conditions, loops and functions
~List~, ~Map~, ~Set~
Sinflar va vorislik | Классы и наследование | Classes and inheritance
~Future~, ~async~, ~await~
# Vidjetlar | Виджеты | Widgets :: Chiroyli ekran yig‘ish | Собрать красивый экран | Put together a good-looking screen
Birinchi ilova: ~MaterialApp~, ~Scaffold~ | Первое приложение: ~MaterialApp~, ~Scaffold~ | A first app: ~MaterialApp~, ~Scaffold~
~StatelessWidget~ va ~StatefulWidget~ | ~StatelessWidget~ и ~StatefulWidget~ | ~StatelessWidget~ and ~StatefulWidget~
~Row~, ~Column~, ~Expanded~
~Container~, ~Padding~, ~Stack~
~ListView~ va ~GridView~ | ~ListView~ и ~GridView~ | ~ListView~ and ~GridView~
Rasm, shrift va mavzu: ~ThemeData~ | Изображения, шрифты и тема: ~ThemeData~ | Images, fonts and theme: ~ThemeData~
Amaliyot: profil ekrani | Практика: экран профиля | Practice: a profile screen
# Harakat va holat | Действия и состояние | Interaction and state :: Bir necha ekranli ilova yozish | Написать приложение из нескольких экранов | Write an app with several screens
Tugma va hodisalar, ~setState()~ | Кнопки и события, ~setState()~ | Buttons and events, ~setState()~
Ekranlar orasida o‘tish: ~Navigator~ | Переходы между экранами: ~Navigator~ | Moving between screens: ~Navigator~
Pastki menyu va tablar | Нижнее меню и вкладки | Bottom navigation and tabs
Forma va tekshiruv: ~Form~ | Формы и проверка: ~Form~ | Forms and validation: ~Form~
Holatni boshqarish: Provider | Управление состоянием: Provider | State management: Provider
Holatni boshqarish: Riverpod yoki Bloc | Управление состоянием: Riverpod или Bloc | State management: Riverpod or Bloc
Amaliyot: vazifalar ilovasi | Практика: приложение задач | Practice: a tasks app
# Ma’lumot bilan ishlash | Работа с данными | Working with data :: Ilovani internet va xotiraga ulash | Подключить приложение к сети и памяти | Connect the app to the network and storage
API’ga so‘rov: ~http~ | Запросы к API: ~http~ | API requests: ~http~
JSON’ni modelga aylantirish | Преобразование JSON в модели | Turning JSON into models
~FutureBuilder~: yuklanish va xato | ~FutureBuilder~: загрузка и ошибка | ~FutureBuilder~: loading and errors
Sozlamalar: ~shared_preferences~ | Настройки: ~shared_preferences~ | Settings: ~shared_preferences~
Telefondagi baza: ~sqflite~ | База на телефоне: ~sqflite~ | An on-device database: ~sqflite~
Firebase: login va baza | Firebase: вход и база | Firebase: login and database
Amaliyot: yangiliklar ilovasi | Практика: приложение новостей | Practice: a news app
# Tayyor ilova | Готовое приложение | A finished app :: Ilovani telefonga o‘rnatish va topshirish | Установить приложение на телефон и сдать | Install the app on a phone and hand it over
Animatsiya: ~AnimatedContainer~, ~Hero~ | Анимация: ~AnimatedContainer~, ~Hero~ | Animation: ~AnimatedContainer~, ~Hero~
Har xil ekran: ~LayoutBuilder~ | Разные экраны: ~LayoutBuilder~ | Screen sizes: ~LayoutBuilder~
Kamera, joylashuv va ruxsatlar | Камера, геолокация и разрешения | Camera, location and permissions
Widget test va xatoni topish | Тесты виджетов и отладка | Widget tests and debugging
Ikonka va ~flutter build apk~ | Иконка и ~flutter build apk~ | App icon and ~flutter build apk~
Google Play’ga tayyorlash | Подготовка к Google Play | Preparing for Google Play
Loyiha himoyasi | Защита проекта | Project demo
! Telefonda ishlaydigan ilova | Приложение, работающее на телефоне | An app running on a phone
- Kamida 4 ta ekran | Не менее 4 экранов | At least 4 screens
- API’dan ma’lumot | Данные из API | Data from an API
- Internetsiz ham ochiladigan ro‘yxat | Список, доступный без интернета | A list that opens offline
- Login | Вход | Login
- Tungi rejim | Тёмная тема | Dark mode
- Tayyor APK fayl | Готовый APK-файл | A finished APK file
? Dart asoslari | Основы Dart | Dart basics
? Vidjetlar | Виджеты | Widgets
? Ro‘yxat ekrani | Экран со списком | A list screen
? Ekranlar orasida o‘tish | Переходы между экранами | Navigation
? Holatni boshqarish | Управление состоянием | State management
? API bilan ishlash | Работа с API | Working with APIs
? Telefonda saqlash | Хранение на телефоне | On-device storage
? APK tayyorlash | Сборка APK | Building an APK
@ maths
# Sonlar va ifodalar | Числа и выражения | Numbers and expressions :: Hisobni xatosiz va tez bajarish | Считать быстро и без ошибок | Calculate quickly and without mistakes
Butun va ratsional sonlar, amallar tartibi | Целые и рациональные числа, порядок действий | Integers and rationals, order of operations
Kasrlar va o‘nli kasrlar | Обыкновенные и десятичные дроби | Fractions and decimals
Foiz va nisbat | Проценты и отношения | Percentages and ratios
Daraja va uning xossalari | Степени и их свойства | Powers and their properties
Ildizlar va irratsional ifodalar | Корни и иррациональные выражения | Roots and radical expressions
Qisqa ko‘paytirish formulalari | Формулы сокращённого умножения | Special product formulas
Takrorlash va nazorat ishi | Повторение и контрольная | Review and test
# Tenglamalar | Уравнения | Equations :: Tenglama turini tanib yechish | Узнавать тип уравнения и решать его | Recognise an equation’s type and solve it
Chiziqli tenglamalar | Линейные уравнения | Linear equations
Kvadrat tenglama va diskriminant | Квадратное уравнение и дискриминант | Quadratics and the discriminant
Viyet teoremasi | Теорема Виета | Vieta’s formulas
Ratsional tenglamalar | Рациональные уравнения | Rational equations
Tenglamalar sistemasi | Системы уравнений | Systems of equations
Matnli masalalar: ish, harakat, aralashma | Текстовые задачи: работа, движение, смеси | Word problems: work, motion, mixtures
Takrorlash va nazorat ishi | Повторение и контрольная | Review and test
# Tengsizlik va funksiya | Неравенства и функции | Inequalities and functions :: Grafikni o‘qish va chizish | Читать и строить графики | Read and draw graphs
Chiziqli va kvadrat tengsizliklar | Линейные и квадратные неравенства | Linear and quadratic inequalities
Intervallar usuli | Метод интервалов | The interval method
Modul: |x| li tenglama va tengsizlik | Модуль: уравнения и неравенства с |x| | Absolute value: equations and inequalities with |x|
Funksiya: aniqlanish va qiymatlar sohasi | Функция: области определения и значений | Functions: domain and range
Chiziqli va kvadrat funksiya grafigi | Графики линейной и квадратичной функции | Linear and quadratic graphs
Grafikni siljitish va cho‘zish | Сдвиг и растяжение графиков | Shifting and stretching graphs
Takrorlash va nazorat ishi | Повторение и контрольная | Review and test
# Progressiya, logarifm, trigonometriya | Прогрессии, логарифмы, тригонометрия | Sequences, logarithms, trigonometry :: Yuqori sinf formulalarini qo‘llash | Применять формулы старших классов | Apply the senior-year formulas
Arifmetik progressiya | Арифметическая прогрессия | Arithmetic sequences
Geometrik progressiya | Геометрическая прогрессия | Geometric sequences
Ko‘rsatkichli tenglamalar | Показательные уравнения | Exponential equations
Logarifm va uning xossalari | Логарифм и его свойства | Logarithms and their properties
Trigonometrik aylana: sin, cos, tg | Тригонометрический круг: sin, cos, tg | The unit circle: sin, cos, tan
Trigonometrik ayniyat va tenglamalar | Тригонометрические тождества и уравнения | Trigonometric identities and equations
Takrorlash va nazorat ishi | Повторение и контрольная | Review and test
# Geometriya | Геометрия | Geometry :: Chizma chizib, masalani isbotlab yechish | Делать чертёж и обосновывать решение | Draw a figure and justify the solution
Burchaklar va parallel to‘g‘ri chiziqlar | Углы и параллельные прямые | Angles and parallel lines
Uchburchak: Pifagor teoremasi, o‘xshashlik | Треугольник: теорема Пифагора, подобие | Triangles: Pythagoras and similarity
Sinuslar va kosinuslar teoremasi | Теоремы синусов и косинусов | The sine and cosine rules
To‘rtburchaklar va yuzalar | Четырёхугольники и площади | Quadrilaterals and areas
Aylana va doira | Окружность и круг | Circles
Vektor va koordinatalar | Векторы и координаты | Vectors and coordinates
Stereometriya: prizma, piramida, silindr, konus, shar | Стереометрия: призма, пирамида, цилиндр, конус, шар | Solids: prism, pyramid, cylinder, cone, sphere
# Analiz va yakun | Анализ и итог | Calculus and wrap-up :: Imtihon savollarini vaqtida yechish | Решать экзамен в отведённое время | Finish exam questions in time
Hosila va differensiallash qoidalari | Производная и правила дифференцирования | Derivatives and the rules of differentiation
Hosila yordamida eng katta va eng kichik qiymat | Наибольшее и наименьшее значение через производную | Maximum and minimum with derivatives
Boshlang‘ich funksiya va integral | Первообразная и интеграл | Antiderivatives and integrals
Kombinatorika va ehtimollik | Комбинаторика и вероятность | Combinatorics and probability
Sinov testi | Пробный тест | Practice test
Xatolar tahlili | Разбор ошибок | Reviewing mistakes
Yakuniy test | Итоговый тест | Final test
! Yakuniy test va mustaqil ish | Итоговый тест и самостоятельная работа | Final test and independent work
- Hamma mavzudan 30 ta masala | 30 задач по всем темам | 30 problems across all topics
- Belgilangan vaqtda yechish | Решение за отведённое время | Solved within a time limit
- To‘liq yozilgan 5 ta yechim | 5 полностью оформленных решений | 5 fully written solutions
- Har xato uchun tahlil | Разбор каждой ошибки | Every mistake analysed
? Kasr, foiz va daraja | Дроби, проценты и степени | Fractions, percentages and powers
? Kvadrat tenglama | Квадратное уравнение | Quadratic equations
? Matnli masala | Текстовые задачи | Word problems
? Tengsizliklar | Неравенства | Inequalities
? Funksiya grafigi | Графики функций | Graphs of functions
? Progressiyalar | Прогрессии | Sequences
? Logarifm | Логарифмы | Logarithms
? Trigonometriya | Тригонометрия | Trigonometry
? Planimetriya | Планиметрия | Plane geometry
? Stereometriya | Стереометрия | Solid geometry
? Hosila va integral | Производная и интеграл | Derivatives and integrals
? Ehtimollik | Вероятность | Probability
? Yakuniy test | Итоговый тест | Final test
@ informatics
# Axborot va kompyuter | Информация и компьютер | Information and computers :: Kompyuter qanday ishlashini tushunish | Понять, как работает компьютер | Understand how a computer works
Axborot va uning turlari | Информация и её виды | Information and its kinds
Axborot o‘lchovi: bit, bayt, kilobayt | Измерение информации: бит, байт, килобайт | Measuring information: bits, bytes, kilobytes
Kompyuter qurilmalari | Устройство компьютера | Computer hardware
Operatsion tizim va dasturlar | Операционная система и программы | Operating systems and software
Fayl va papkalar bilan ishlash | Работа с файлами и папками | Files and folders
Internet va xavfsizlik, kuchli parol | Интернет и безопасность, надёжный пароль | The internet, safety and strong passwords
Amaliyot va qisqa test | Практика и короткий тест | Practice and a short quiz
# Sanoq sistemasi va mantiq | Системы счисления и логика | Number systems and logic :: Ikkilik sonlar bilan erkin ishlash | Свободно работать с двоичными числами | Work freely with binary numbers
Ikkilik sanoq sistemasi | Двоичная система счисления | The binary system
Sakkizlik va o‘n oltilik sistema | Восьмеричная и шестнадцатеричная системы | Octal and hexadecimal
Bir sistemadan boshqasiga o‘tkazish | Перевод между системами | Converting between systems
Matn, rasm va tovushni kodlash | Кодирование текста, изображения и звука | Encoding text, images and sound
Mantiqiy amallar: VA, YOKI, EMAS | Логические операции: И, ИЛИ, НЕ | Logical operations: AND, OR, NOT
Rostlik jadvali | Таблицы истинности | Truth tables
Takrorlash va nazorat ishi | Повторение и контрольная | Review and test
# Ofis dasturlari | Офисные программы | Office software :: Hujjat, jadval va taqdimot tayyorlash | Готовить документы, таблицы и презентации | Prepare documents, spreadsheets and slides
Word: matn va uslublar | Word: текст и стили | Word: text and styles
Word: jadval, rasm, mundarija | Word: таблицы, рисунки, оглавление | Word: tables, pictures, contents
Excel: katak, format, ~=SUM()~ | Excel: ячейки, формат, ~=SUM()~ | Excel: cells, formats, ~=SUM()~
Excel: ~=IF()~, ~=AVERAGE()~, ~=COUNTIF()~ | Excel: ~=IF()~, ~=AVERAGE()~, ~=COUNTIF()~ | Excel: ~=IF()~, ~=AVERAGE()~, ~=COUNTIF()~
Excel: filtr va diagramma | Excel: фильтры и диаграммы | Excel: filters and charts
PowerPoint: yaxshi taqdimot qoidalari | PowerPoint: правила хорошей презентации | PowerPoint: what makes good slides
Amaliyot: sinf hisoboti | Практика: отчёт о классе | Practice: a class report
# Algoritm va dastur | Алгоритм и программа | Algorithms and programs :: Masalani qadamlarga bo‘lib yechish | Решать задачу по шагам | Solve a problem step by step
Algoritm va blok-sxema | Алгоритм и блок-схема | Algorithms and flowcharts
Chiziqli algoritm | Линейный алгоритм | Linear algorithms
Tarmoqlanish: ~if~ | Ветвление: ~if~ | Branching: ~if~
Takrorlanish: ~for~, ~while~ | Повторение: ~for~, ~while~ | Repetition: ~for~, ~while~
Massiv va ro‘yxat | Массивы и списки | Arrays and lists
Oddiy masalalarni Python’da yechish | Решение простых задач на Python | Solving simple problems in Python
Amaliyot: test dasturi | Практика: программа-тест | Practice: a quiz program
# Baza, web va yakun | Базы, веб и итог | Databases, the web and wrap-up :: Bilimni bitta ishda birlashtirish | Соединить знания в одной работе | Bring the knowledge together
Ma’lumotlar bazasi: jadval va kalit | Базы данных: таблица и ключ | Databases: tables and keys
Oddiy so‘rov: ~SELECT~ | Простой запрос: ~SELECT~ | A simple query: ~SELECT~
Kompyuter tarmoqlari | Компьютерные сети | Computer networks
HTML bilan kichik sahifa | Небольшая страница на HTML | A small HTML page
Sun’iy intellektdan to‘g‘ri foydalanish | Правильное использование ИИ | Using AI responsibly
Loyiha ustida ishlash | Работа над проектом | Working on the project
Yakuniy test va himoya | Итоговый тест и защита | Final test and project demo
! Raqamli loyiha va yakuniy test | Цифровой проект и итоговый тест | A digital project and a final test
- Excel’da hisobot va diagramma | Отчёт и диаграмма в Excel | A report and chart in Excel
- 8 slaydli taqdimot | Презентация из 8 слайдов | An 8-slide presentation
- Bitta masala uchun blok-sxema | Блок-схема одной задачи | A flowchart for one problem
- Shu masalaning Python dasturi | Программа на Python для этой задачи | A Python program for that problem
- Yakuniy test | Итоговый тест | A final test
? Axborot o‘lchovi | Измерение информации | Measuring information
? Kompyuter qurilmalari | Устройство компьютера | Computer hardware
? Sanoq sistemalari | Системы счисления | Number systems
? Mantiqiy amallar | Логические операции | Logical operations
? Word hujjati | Документ Word | A Word document
? Excel formulalari | Формулы Excel | Excel formulas
? Taqdimot | Презентация | A presentation
? Blok-sxema | Блок-схема | Flowcharts
? Python’da masala | Задача на Python | A problem in Python
? Yakuniy test | Итоговый тест | Final test
@ sat
# Boshlanish va algebra | Старт и алгебра | Getting started and algebra :: Boshlang‘ich ballni bilish va chiziqli masalalar | Узнать стартовый балл и освоить линейные задачи | Know the starting score and master linear problems
Imtihon tuzilishi: 2 modul, 44 savol, 70 daqiqa | Формат экзамена: 2 модуля, 44 вопроса, 70 минут | The exam: 2 modules, 44 questions, 70 minutes
Diagnostik test va reja | Диагностический тест и план | Diagnostic test and plan
Bir o‘zgaruvchili chiziqli tenglama | Линейные уравнения с одной переменной | Linear equations in one variable
Chiziqli funksiya: qiyalik va kesishma | Линейная функция: наклон и пересечение | Linear functions: slope and intercept
Ikki o‘zgaruvchili tenglama va grafik | Уравнения с двумя переменными и график | Equations in two variables and their graphs
Tenglamalar sistemasi: yechimlar soni | Системы уравнений: число решений | Systems of equations: number of solutions
Chiziqli tengsizliklar | Линейные неравенства | Linear inequalities
# Advanced Math | Advanced Math | Advanced Math :: Chiziqli bo‘lmagan masalalarni yechish | Решать нелинейные задачи | Solve non-linear problems
Teng kuchli ifodalar va ko‘paytuvchilarga ajratish | Равносильные выражения и разложение на множители | Equivalent expressions and factoring
Kvadrat tenglama: diskriminant | Квадратные уравнения: дискриминант | Quadratics: the discriminant
Parabola: uch va nollar | Парабола: вершина и нули | Parabolas: vertex and zeros
Ko‘rsatkichli o‘sish va kamayish | Показательный рост и убывание | Exponential growth and decay
Ildizli, ratsional va modulli tenglamalar | Уравнения с корнями, дробями и модулем | Radical, rational and absolute value equations
Ko‘phadlar va funksiya yozuvi f(x) | Многочлены и запись f(x) | Polynomials and f(x) notation
Vaqtli mini-test | Мини-тест на время | A timed mini-test
# Ma’lumot tahlili | Анализ данных | Data analysis :: Jadval va grafikdan to‘g‘ri xulosa chiqarish | Делать верные выводы из таблиц и графиков | Draw correct conclusions from tables and graphs
Nisbat, tezlik va birliklar | Отношения, скорость и единицы | Ratios, rates and units
Foizlar | Проценты | Percentages
O‘rtacha, mediana, yoyilish | Среднее, медиана, разброс | Mean, median and spread
Scatterplot va trend chizig‘i | Диаграмма рассеяния и линия тренда | Scatterplots and lines of best fit
Ehtimollik va shartli ehtimollik | Вероятность и условная вероятность | Probability and conditional probability
Tanlanma, xatolik chegarasi va tajriba | Выборка, погрешность и эксперимент | Samples, margin of error and experiments
Vaqtli mini-test | Мини-тест на время | A timed mini-test
# Geometriya va trigonometriya | Геометрия и тригонометрия | Geometry and trigonometry :: Chizmali savollarda ball yo‘qotmaslik | Не терять баллы на чертежах | Lose no points on figures
Yuza va hajm | Площадь и объём | Area and volume
Burchak va uchburchaklar, o‘xshashlik | Углы и треугольники, подобие | Angles, triangles and similarity
Pifagor teoremasi va maxsus uchburchaklar | Теорема Пифагора и особые треугольники | Pythagoras and special right triangles
sin, cos, tan va radian | sin, cos, tan и радианы | sin, cos, tan and radians
Aylana tenglamasi, yoy va sektor | Уравнение окружности, дуга и сектор | Circle equations, arcs and sectors
Desmos kalkulyatoridan foydalanish | Работа с калькулятором Desmos | Using the Desmos calculator
Vaqtli mini-test | Мини-тест на время | A timed mini-test
# To‘liq testlar | Полные тесты | Full tests :: Vaqtni boshqarish va xatoni kamaytirish | Управлять временем и уменьшать ошибки | Manage time and cut mistakes
Bluebook: 1-to‘liq test | Bluebook: полный тест 1 | Bluebook: full test 1
Xatolar daftari | Журнал ошибок | A mistake log
Eng qiyin savollar: 2-modul | Самые сложные вопросы: модуль 2 | The hardest questions: module 2
Zaif mavzularni mustahkamlash | Работа над слабыми темами | Strengthening weak topics
Bluebook: 2-to‘liq test | Bluebook: полный тест 2 | Bluebook: full test 2
Oxirgi takrorlash: formulalar | Последнее повторение: формулы | Final review: formulas
Yakuniy test va imtihon kuni rejasi | Итоговый тест и план на день экзамена | Final test and exam-day plan
! Imtihon sharoitidagi yakuniy test | Итоговый тест в условиях экзамена | A final test under exam conditions
- To‘liq SAT Math: 44 savol | Полный SAT Math: 44 вопроса | Full SAT Math: 44 questions
- 70 daqiqada tugatish | Завершить за 70 минут | Finished in 70 minutes
- Natijani diagnostik test bilan solishtirish | Сравнить с диагностическим тестом | Compared with the diagnostic test
- Har xatoning sababini yozish | Записать причину каждой ошибки | A reason written for every mistake
? Diagnostik test | Диагностический тест | Diagnostic test
? Chiziqli tenglama va sistema | Линейные уравнения и системы | Linear equations and systems
? Kvadrat va ko‘rsatkichli funksiya | Квадратичная и показательная функции | Quadratic and exponential functions
? Foiz va nisbat | Проценты и отношения | Percentages and ratios
? Statistika va ehtimollik | Статистика и вероятность | Statistics and probability
? Geometriya | Геометрия | Geometry
? Trigonometriya va aylana | Тригонометрия и окружность | Trigonometry and circles
? Desmos | Desmos | Desmos
? 1-to‘liq test | Полный тест 1 | Full test 1
? 2-to‘liq test | Полный тест 2 | Full test 2
? Yakuniy test | Итоговый тест | Final test
@ programming
# Dasturchi fikrlashi | Мышление программиста | Thinking like a programmer :: Masalani kompyuter tushunadigan qadamlarga bo‘lish | Разбивать задачу на понятные компьютеру шаги | Break a problem into steps a computer can follow
Dastur nima, tillar va ular qayerda ishlatiladi | Что такое программа, языки и их применение | What a program is, languages and where they are used
Algoritm va blok-sxema | Алгоритм и блок-схема | Algorithms and flowcharts
Muhitni sozlash va birinchi dastur | Настройка среды и первая программа | Setting up and a first program
O‘zgaruvchilar va turlar | Переменные и типы | Variables and types
Kiritish, chiqarish va hisoblash | Ввод, вывод и вычисления | Input, output and arithmetic
Xato xabarini o‘qish va tuzatish | Чтение и исправление ошибок | Reading and fixing error messages
Amaliyot: valyuta hisoblagich | Практика: конвертер валют | Practice: a currency converter
# Shart, sikl va funksiya | Условия, циклы и функции | Conditions, loops and functions :: Takrorni kamaytirib, aniq kod yozish | Писать ясный код без повторов | Write clear code without repetition
Shartlar | Условия | Conditions
Mantiqiy amallar | Логические операции | Logical operators
Sikllar | Циклы | Loops
Ichma-ich sikllar | Вложенные циклы | Nested loops
Funksiyalar | Функции | Functions
Rekursiya bilan tanishuv | Знакомство с рекурсией | A first look at recursion
Amaliyot: “Sonni top” o‘yini | Практика: игра «Угадай число» | Practice: a guess-the-number game
# Ma’lumot va algoritm | Данные и алгоритмы | Data and algorithms :: Masalaga mos usulni tanlash | Выбирать подходящий способ решения | Choose the right approach for a problem
Massiv va ro‘yxat | Массивы и списки | Arrays and lists
Satrlar bilan ishlash | Работа со строками | Working with strings
Lug‘at va to‘plam | Словари и множества | Dictionaries and sets
Chiziqli va binar qidiruv | Линейный и бинарный поиск | Linear and binary search
Saralash algoritmlari | Алгоритмы сортировки | Sorting algorithms
Algoritm tezligi: O(n), O(log n) | Скорость алгоритма: O(n), O(log n) | Algorithm speed: O(n), O(log n)
Masalalar yechish kuni | День решения задач | Problem-solving day
# Yo‘nalish va loyiha | Направление и проект | Direction and a project :: Kichik loyihani boshidan oxirigacha qilish | Сделать небольшой проект от начала до конца | Take a small project from start to finish
Fayl bilan ishlash | Работа с файлами | Working with files
Sinf va obyekt | Классы и объекты | Classes and objects
Git: ~commit~ va ~push~ | Git: ~commit~ и ~push~ | Git: ~commit~ and ~push~
Baza bilan tanishuv: SQL | Знакомство с базами: SQL | A first look at databases: SQL
Web qanday ishlaydi: frontend va backend | Как устроен веб: frontend и backend | How the web works: frontend and backend
Loyiha ustida ishlash | Работа над проектом | Working on the project
Himoya va keyingi yo‘nalishni tanlash | Защита и выбор направления | Project demo and choosing a path
! Mustaqil yozilgan birinchi dastur | Первая самостоятельная программа | A first independent program
- Foydalanuvchi bilan muloqot qiladigan menyu | Меню для общения с пользователем | A menu the user can work with
- Ma’lumotni faylda saqlash | Хранение данных в файле | Data saved to a file
- Funksiyalarga bo‘lingan kod | Код, разделённый на функции | Code split into functions
- Noto‘g‘ri kiritishga chidamli | Устойчивость к неверному вводу | Copes with wrong input
- GitHub’dagi kod | Код на GitHub | Code on GitHub
? Blok-sxema chizish | Нарисовать блок-схему | Draw a flowchart
? O‘zgaruvchi va turlar | Переменные и типы | Variables and types
? Shartlar | Условия | Conditions
? Sikllar | Циклы | Loops
? Funksiyalar | Функции | Functions
? Ro‘yxat va lug‘at | Списки и словари | Lists and dictionaries
? Qidiruv va saralash | Поиск и сортировка | Searching and sorting
? Fayl bilan ishlash | Работа с файлами | Working with files
? Git
? O‘z loyihasi | Собственный проект | A project of one’s own
`;
