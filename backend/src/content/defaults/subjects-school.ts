import { t } from './text.js';

/** Matematika, informatika, SAT va dasturlash. */
export const SCHOOL_SUBJECTS = [
  {
    title: t('Matematika', 'Математика', 'Mathematics'),
    text: t(
      'Maktab dasturidan chuqurlashtirilgan guruhlargacha',
      'От школьной программы до углублённых групп',
      'From the school programme to advanced groups',
    ),
    art: 'maths',
    image: '',
    details: t(
      'Mavzuni formulani yodlashdan emas, uning qayerdan kelib chiqqanini tushunishdan boshlaymiz. Keyin oddiy misoldan imtihon darajasidagi masalagacha bosqichma-bosqich boramiz. Bu fandan maktabda to‘rt o‘quv yili, o‘quv markazlarida esa chuqurlashtirilgan guruhlarda dars berganman.',
      'Начинаем не с заучивания формулы, а с понимания, откуда она взялась. Затем шаг за шагом идём от простого примера к задаче экзаменационного уровня. За плечами четыре учебных года в школе и углублённые группы в учебных центрах.',
      'We start with where a formula comes from, not with memorising it, and then move step by step from simple examples to exam-level problems. I have taught this for four academic years at school and in advanced groups at learning centres.',
    ),
    facts: [
      { value: t('120+'), label: t('darslar', 'уроков', 'lessons') },
      { value: t('50+'), label: t('masalalar', 'задач', 'problems') },
      { value: t('100%'), label: t('amaliyot', 'практика', 'practice') },
      {
        value: t('UZ / RU'),
        label: t('dars tili', 'язык занятий', 'teaching languages'),
      },
    ],
    topics: [
      {
        icon: 'calc',
        title: t('Algebra', 'Алгебра', 'Algebra'),
        text: t(
          'Tenglamalar, tengsizliklar, ko‘phadlar, progressiyalar',
          'Уравнения, неравенства, многочлены, прогрессии',
          'Equations, inequalities, polynomials, progressions',
        ),
      },
      {
        icon: 'graph',
        title: t('Funksiyalar', 'Функции', 'Functions'),
        text: t(
          'Grafik chizish va o‘qish, chiziqli, kvadrat, ko‘rsatkichli funksiyalar',
          'Построение и чтение графиков, линейные, квадратичные, показательные функции',
          'Drawing and reading graphs; linear, quadratic and exponential functions',
        ),
      },
      {
        icon: 'shape',
        title: t('Geometriya', 'Геометрия', 'Geometry'),
        text: t(
          'Uchburchaklar, aylana, yuzalar, fazoviy jismlar',
          'Треугольники, окружность, площади, объёмные тела',
          'Triangles, circles, areas, solids',
        ),
      },
      {
        icon: 'wave',
        title: t('Trigonometriya', 'Тригонометрия', 'Trigonometry'),
        text: t(
          'Birlik aylana, ayniyatlar, trigonometrik tenglamalar',
          'Единичная окружность, тождества, тригонометрические уравнения',
          'The unit circle, identities, trigonometric equations',
        ),
      },
      {
        icon: 'chart',
        title: t(
          'Ehtimollar va statistika',
          'Вероятность и статистика',
          'Probability and statistics',
        ),
        text: t(
          'Kombinatorika, o‘rtacha qiymat, ma’lumotni jadval va diagrammada o‘qish',
          'Комбинаторика, среднее значение, чтение таблиц и диаграмм',
          'Combinatorics, averages, reading tables and charts',
        ),
      },
      {
        icon: 'text',
        title: t('Matnli masalalar', 'Текстовые задачи', 'Word problems'),
        text: t(
          'Harakat, foiz, aralashma: shartni tenglamaga aylantirish',
          'Движение, проценты, смеси: как превратить условие в уравнение',
          'Motion, percentages, mixtures: turning a story into an equation',
        ),
      },
    ],
    result: t(
      'O‘quvchi yangi masalani ko‘rganda formulani izlamaydi, shartni o‘qib, yo‘lini o‘zi tanlaydi.',
      'Увидев новую задачу, ученик не ищет готовую формулу, а читает условие и сам выбирает путь.',
      'Facing a new problem, the student does not hunt for a formula but reads the question and picks a way in.',
    ),
  },
  {
    title: t('SAT Math'),
    text: t(
      'Imtihonni o‘zi topshirib, 790 ball olgan ustoz bilan',
      'С учителем, чей собственный результат 790 баллов',
      'With someone who sat the exam and scored 790',
    ),
    art: 'sat',
    image: '',
    details: t(
      'Imtihonni o‘zim topshirib, 800 dan 790 ball olganman. Shuning uchun faqat mavzuni emas, savol qanday tuzilishi, vaqtni qanday taqsimlash va qaysi joyda xato qilinishini ham ko‘rsataman.',
      'Мой собственный результат на этом экзамене: 790 из 800. Поэтому показываю не только тему, но и то, как построен вопрос, как распределить время и где чаще всего ошибаются.',
      'I sat this exam myself and scored 790 out of 800. So I show not only the topic, but also how a question is built, how to spread your time and where people slip.',
    ),
    facts: [
      { value: t('200+'), label: t('savollar', 'вопросов', 'questions') },
      {
        value: t('10+'),
        label: t('to‘liq testlar', 'полных тестов', 'full tests'),
      },
      { value: t('95%'), label: t('natija', 'результат', 'result') },
      {
        value: t('UZ / RU'),
        label: t('dars tili', 'язык занятий', 'teaching languages'),
      },
    ],
    topics: [
      {
        icon: 'calc',
        title: t('Algebra', 'Алгебра', 'Algebra'),
        text: t(
          'Chiziqli tenglamalar, tengsizliklar va ularning sistemalari',
          'Линейные уравнения, неравенства и их системы',
          'Linear equations, inequalities and systems',
        ),
      },
      {
        icon: 'graph',
        title: t('Advanced Math'),
        text: t(
          'Kvadrat va ko‘rsatkichli funksiyalar, murakkab ifodalar',
          'Квадратичные и показательные функции, сложные выражения',
          'Quadratic and exponential functions, complex expressions',
        ),
      },
      {
        icon: 'chart',
        title: t('Problem-Solving and Data Analysis'),
        text: t(
          'Nisbat, foiz, ehtimol, jadval va grafiklar',
          'Отношения, проценты, вероятность, таблицы и графики',
          'Ratios, percentages, probability, tables and graphs',
        ),
      },
      {
        icon: 'shape',
        title: t('Geometry and Trigonometry'),
        text: t(
          'Yuza, hajm, burchaklar, aylana, uchburchaklar',
          'Площадь, объём, углы, окружность, треугольники',
          'Area, volume, angles, circles, triangles',
        ),
      },
      {
        icon: 'clock',
        title: t(
          'Vaqt va strategiya',
          'Время и стратегия',
          'Timing and strategy',
        ),
        text: t(
          'Savollarni tartiblash, Desmos kalkulyatori, tekshirish usullari',
          'Порядок решения, калькулятор Desmos, способы проверки',
          'Question order, the Desmos calculator, ways to check answers',
        ),
      },
      {
        icon: 'target',
        title: t('Xatolar tahlili', 'Разбор ошибок', 'Learning from mistakes'),
        text: t(
          'Har mashq testidan keyin qaysi savolda va nega adashilganini topish',
          'После каждого теста выясняем, где и почему была ошибка',
          'After each practice test we find where and why marks were lost',
        ),
      },
    ],
    result: t(
      'O‘quvchi imtihon tuzilishini, o‘zining kuchli va zaif mavzularini hamda vaqtni qanday taqsimlashni biladi.',
      'Ученик знает устройство экзамена, свои сильные и слабые темы и умеет распределять время.',
      'The student knows how the exam works, which topics are strong or weak, and how to spend the time.',
    ),
  },
  {
    title: t('Informatika', 'Информатика', 'Informatics'),
    text: t(
      'Kompyuter savodxonligi, algoritmlar, ilk dasturlar',
      'Компьютерная грамотность, алгоритмы, первые программы',
      'Computer literacy, algorithms, first programs',
    ),
    art: 'informatics',
    image: '',
    details: t(
      'Maktab informatikasi kompyuterni ishonch bilan ishlatishdan boshlanadi va algoritm tuzishgacha boradi. Dars amaliy: o‘quvchi har mavzudan keyin o‘zi biror narsa yasaydi. Bu fandan ham maktabda to‘rt o‘quv yili dars berganman.',
      'Школьная информатика начинается с уверенной работы за компьютером и доходит до составления алгоритмов. Занятия практические: после каждой темы ученик делает что-то своё. По этому предмету тоже четыре учебных года школьного опыта.',
      'School informatics starts with using a computer confidently and goes as far as building algorithms. Lessons are practical: after each topic the student makes something. I have taught this at school for four academic years as well.',
    ),
    facts: [
      { value: t('80+'), label: t('darslar', 'уроков', 'lessons') },
      {
        value: t('40+'),
        label: t(
          'amaliy mashqlar',
          'практических заданий',
          'practical exercises',
        ),
      },
      {
        value: t('100%'),
        label: t('amaliy loyiha', 'практический проект', 'practical project'),
      },
      {
        value: t('UZ / RU'),
        label: t('dars tili', 'язык занятий', 'teaching languages'),
      },
    ],
    topics: [
      {
        icon: 'laptop',
        title: t(
          'Kompyuter savodxonligi',
          'Компьютерная грамотность',
          'Computer literacy',
        ),
        text: t(
          'Fayl va papkalar, qurilmalar, dasturlar bilan ishlash',
          'Файлы и папки, устройства, работа с программами',
          'Files and folders, devices, working with programs',
        ),
      },
      {
        icon: 'table',
        title: t('Ofis dasturlari', 'Офисные программы', 'Office tools'),
        text: t(
          'Hujjat, jadval va formulalar, taqdimot',
          'Документы, таблицы и формулы, презентации',
          'Documents, spreadsheets with formulas, presentations',
        ),
      },
      {
        icon: 'layers',
        title: t(
          'Sanoq sistemalari va mantiq',
          'Системы счисления и логика',
          'Number systems and logic',
        ),
        text: t(
          'Ikkilik sanoq sistemasi, mantiqiy amallar',
          'Двоичная система, логические операции',
          'Binary numbers, logical operations',
        ),
      },
      {
        icon: 'branch',
        title: t('Algoritmlar', 'Алгоритмы', 'Algorithms'),
        text: t(
          'Blok-sxema, shart, takrorlash, masalani qadamlarga bo‘lish',
          'Блок-схемы, условия, циклы, разбиение задачи на шаги',
          'Flowcharts, conditions, loops, breaking a problem into steps',
        ),
      },
      {
        icon: 'lock',
        title: t(
          'Internet xavfsizligi',
          'Безопасность в интернете',
          'Online safety',
        ),
        text: t(
          'Kuchli parol, shaxsiy ma’lumot, firibgarlikni tanish',
          'Надёжный пароль, личные данные, как распознать мошенников',
          'Strong passwords, personal data, spotting scams',
        ),
      },
      {
        icon: 'play',
        title: t('Birinchi dasturlar', 'Первые программы', 'First programs'),
        text: t(
          'Algoritmni Python’da ishlaydigan kodga aylantirish',
          'Как превратить алгоритм в работающий код на Python',
          'Turning an algorithm into working Python code',
        ),
      },
    ],
    result: t(
      'O‘quvchi kompyuterda mustaqil ishlaydi va oddiy masalaga algoritm tuza oladi.',
      'Ученик самостоятельно работает за компьютером и составляет алгоритм для простой задачи.',
      'The student works on a computer independently and can write an algorithm for a simple task.',
    ),
  },
  {
    title: t('Dasturlash', 'Программирование', 'Programming'),
    text: t(
      'Najot Ta’lim Full-Stack Bootcamp bilimiga tayanib',
      'На основе Full-Stack Bootcamp в Najot Ta’lim',
      'Built on the Najot Ta’lim Full-Stack bootcamp',
    ),
    art: 'programming',
    image: '',
    details: t(
      'Noldan boshlovchilar uchun kirish: dasturchi qanday o‘ylaydi, katta masala kichik qadamlarga qanday bo‘linadi. Shundan keyin o‘quvchi veb-sahifa, server, Python yoki mobil ilova yo‘nalishini tanlab davom etadi.',
      'Вход для начинающих с нуля: как мыслит программист и как большая задача делится на маленькие шаги. После этого ученик выбирает направление: веб-страницы, сервер, Python или мобильные приложения.',
      'A start for complete beginners: how a programmer thinks and how a big task becomes small steps. After this, students choose a direction: web pages, the server side, Python or mobile apps.',
    ),
    facts: [
      { value: t('60+'), label: t('darslar', 'уроков', 'lessons') },
      {
        value: t('30+'),
        label: t(
          'amaliy loyiha',
          'практических проектов',
          'practical projects',
        ),
      },
      { value: t('100%'), label: t('amaliyot', 'практика', 'practice') },
      {
        value: t('UZ / RU'),
        label: t('dars tili', 'язык занятий', 'teaching languages'),
      },
    ],
    topics: [
      {
        icon: 'box',
        title: t(
          'O‘zgaruvchi va shartlar',
          'Переменные и условия',
          'Variables and conditions',
        ),
        text: t(
          'Dastur ma’lumotni qanday saqlaydi va qaror qiladi',
          'Как программа хранит данные и принимает решения',
          'How a program stores data and makes decisions',
        ),
      },
      {
        icon: 'loop',
        title: t(
          'Sikl va funksiyalar',
          'Циклы и функции',
          'Loops and functions',
        ),
        text: t(
          'Takroriy ishni dasturga topshirish, kodni qayta ishlatish',
          'Как поручить повторы программе и использовать код снова',
          'Handing repetition to the program and reusing code',
        ),
      },
      {
        icon: 'bug',
        title: t('Xatoni topish', 'Поиск ошибок', 'Debugging'),
        text: t(
          'Xato matnini o‘qish, sababini qadam-baqadam qidirish',
          'Чтение сообщений об ошибке, пошаговый поиск причины',
          'Reading error messages and tracing the cause step by step',
        ),
      },
      {
        icon: 'branch',
        title: t('Git va GitHub', 'Git и GitHub', 'Git and GitHub'),
        text: t(
          'Kod tarixini saqlash, o‘z ishini boshqalarga ko‘rsatish',
          'История кода и публикация своих работ',
          'Keeping code history and showing your work',
        ),
      },
      {
        icon: 'layers',
        title: t(
          'Algoritm tuzish',
          'Составление алгоритмов',
          'Building algorithms',
        ),
        text: t(
          'Masalani qog‘ozda qadamlarga bo‘lish, blok-sxema',
          'Разбор задачи на шаги на бумаге, блок-схемы',
          'Breaking a problem into steps on paper, flowcharts',
        ),
      },
      {
        icon: 'play',
        title: t('Birinchi loyiha', 'Первый проект', 'A first project'),
        text: t(
          'O‘rganilganlarni bitta kichik dasturda birlashtirish',
          'Всё изученное в одной небольшой программе',
          'Bringing everything together in one small program',
        ),
      },
    ],
    result: t(
      'O‘quvchi kichik dasturni boshidan oxirigacha o‘zi yozadi va qaysi yo‘nalish qiziq ekanini tushunadi.',
      'Ученик сам пишет небольшую программу от начала до конца и понимает, какое направление ему интересно.',
      'The student writes a small program from start to finish and knows which direction they like.',
    ),
  },
];
