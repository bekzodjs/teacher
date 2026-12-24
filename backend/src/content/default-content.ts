/** Baza bo'sh bo'lganda saytga shu ma'lumotlar yoziladi. Keyin hammasi /admin da tahrirlanadi. */
const t = (uz: string, ru = '', en = '') => ({ uz, ru, en });
const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;

const SAT_LINK = drive('1CRuAbJYd1qzrQ1I6cQwknJiDNoxgtJlj');

export const DEFAULT_CONTENT: Record<string, Record<string, unknown>> = {
  person: {
    name: 'Bekzod Toxtamuratov',
    role: t(
      'Matematika va informatika o‘qituvchisi',
      'Учитель математики и информатики',
      'Maths and informatics teacher',
    ),
    portrait: '/images/portret.webp',
    face: '/images/yuz.jpg',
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
  },
  hero: {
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
  },
  about: {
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
  },
  subjects: {
    title: t('Nimalarni o‘rgataman', 'Чему я учу', 'What I can teach'),
    text: t(
      'Maktab sinflari, o‘quv markazi guruhlari va imtihonga tayyorgarlik uchun.',
      'Для школьных классов, групп учебных центров и подготовки к экзаменам.',
      'For school classes, learning-centre groups and exam preparation.',
    ),
    techTitle: t(
      'Dasturlash texnologiyalari',
      'Технологии программирования',
      'Programming technologies',
    ),
    items: [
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
            label: t(
              'amaliy loyiha',
              'практический проект',
              'practical project',
            ),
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
            title: t(
              'Birinchi dasturlar',
              'Первые программы',
              'First programs',
            ),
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
            title: t(
              'Xatolar tahlili',
              'Разбор ошибок',
              'Learning from mistakes',
            ),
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
            title: t(
              'Sahifa tuzilishi',
              'Структура страницы',
              'Page structure',
            ),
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
            title: t(
              'Xatolarni ushlash',
              'Обработка ошибок',
              'Handling errors',
            ),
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
            title: t(
              'Interface va type',
              'Interface и type',
              'Interface and type',
            ),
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
            title: t(
              'React bilan birga',
              'Вместе с React',
              'Together with React',
            ),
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
            title: t(
              'Fayl va paketlar',
              'Файлы и пакеты',
              'Files and packages',
            ),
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
            title: t(
              'Bazaga ulash',
              'Подключение базы',
              'Connecting a database',
            ),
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
            title: t(
              'Serverga chiqarish',
              'Публикация на сервере',
              'Deployment',
            ),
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
            title: t(
              'Branch va merge',
              'Ветки и слияние',
              'Branches and merging',
            ),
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
            title: t(
              'Ma’lumot tuzilmalari',
              'Структуры данных',
              'Data structures',
            ),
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
          { value: t('6'), label: t('mavzu', 'тем', 'topics') },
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
            title: t(
              'API bilan ishlash',
              'Работа с API',
              'Working with an API',
            ),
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
    ],
  },
  methods: {
    title: t(
      'Zamonaviy pedagogik metodlar',
      'Современные педагогические методы',
      'Modern teaching methods',
    ),
    text: t(
      'Innovatsion ta’lim: samarali natija va ijodiy fikrlash sari. Metodni bosing, dars qanday o‘tishini ko‘rasiz.',
      'Инновационное обучение: к результату и творческому мышлению. Нажмите на метод и посмотрите, как проходит урок.',
      'Innovative teaching that leads to results and creative thinking. Open a method to see how the lesson goes.',
    ),
    items: [
      {
        title: t('Aqliy hujum', 'Мозговой штурм', 'Brainstorming'),
        text: t(
          'Erkin fikrlash va yangi g‘oyalar yaratish',
          'Свободное мышление и новые идеи',
          'Free thinking and new ideas',
        ),
        art: 'brainstorm',
        icon: 'target',
        details: t(
          'Sinfga bitta ochiq savol beriladi va qisqa vaqt ichida hamma o‘z fikrini aytadi. Bu paytda hech bir fikr tanqid qilinmaydi, hammasi doskaga yoziladi. Keyin fikrlar birga saralanadi va eng kuchlisi tekshirib ko‘riladi.',
          'Класс получает один открытый вопрос, и за короткое время каждый предлагает свою идею. На этом этапе идеи не критикуют, все они записываются на доску. Затем их вместе сортируют, а самую сильную проверяют на деле.',
          'The class gets one open question, and everyone offers an idea within a few minutes. Nothing is criticised at this point; every idea goes on the board. Then we sort them together and test the strongest one.',
        ),
        steps: [
          {
            title: t('Savol', 'Вопрос', 'The question'),
            text: t(
              'Bitta aniq, lekin bir nechta yechimi bor savol qo‘yiladi',
              'Один чёткий вопрос, у которого несколько решений',
              'One clear question that has several solutions',
            ),
          },
          {
            title: t('Fikrlar', 'Идеи', 'Ideas'),
            text: t(
              '3 dan 5 daqiqagacha hamma fikr tanqidsiz yoziladi',
              'От 3 до 5 минут записываем все идеи без критики',
              'For 3 to 5 minutes every idea is written down without criticism',
            ),
          },
          {
            title: t('Saralash', 'Отбор', 'Sorting'),
            text: t(
              'O‘xshash fikrlar birlashtiriladi, eng foydalisiga ovoz beriladi',
              'Похожие идеи объединяем, за самые полезные голосуем',
              'Similar ideas are merged and the class votes for the most useful',
            ),
          },
          {
            title: t('Tekshirish', 'Проверка', 'Testing'),
            text: t(
              'Tanlangan yechim masalada sinab ko‘riladi',
              'Выбранное решение проверяем на задаче',
              'The chosen solution is tried out on the problem',
            ),
          },
        ],
        examples: [
          {
            title: t('Matematikada', 'В математике', 'In maths'),
            text: t(
              '“Maktab hovlisining yuzini lentasiz qanday o‘lchaymiz?” Bu savoldan yuza, masshtab va taqribiy hisob mavzulari ochiladi.',
              '«Как измерить площадь школьного двора без рулетки?» Этот вопрос открывает темы площади, масштаба и приближённых вычислений.',
              '“How can we measure the school yard without a tape measure?” The question leads into area, scale and estimation.',
            ),
          },
          {
            title: t('Informatikada', 'В информатике', 'In computer science'),
            text: t(
              '“Navbatni kamaytiradigan dastur nima qilishi kerak?” Fikrlardan dastur vazifalari ro‘yxati tuziladi.',
              '«Что должна делать программа, которая сокращает очередь?» Из идей складывается список функций программы.',
              '“What should an app that shortens queues do?” The ideas turn into a list of features.',
            ),
          },
        ],
        result: t(
          'O‘quvchi xato qilishdan qo‘rqmay fikr aytadi va bitta masalaga bir necha tomondan qarashni o‘rganadi.',
          'Ученик высказывает идеи без страха ошибиться и учится смотреть на задачу с разных сторон.',
          'Students speak up without fear of being wrong and learn to look at a problem from several sides.',
        ),
      },
      {
        title: t('Klaster', 'Кластер', 'Cluster'),
        text: t(
          'Bilimlarni tizimlashtirish va bog‘lash',
          'Систематизация знаний и связи между ними',
          'Organising knowledge and linking it together',
        ),
        art: 'cluster',
        icon: 'branch',
        details: t(
          'O‘rtaga asosiy tushuncha yoziladi, undan shoxlar chiqadi: turlari, xossalari, formulalari, qo‘llanishi. Katta mavzu bitta varaqqa sig‘adi va qaysi bilim qaysi biriga bog‘langani ko‘rinadi. Mavzu boshida ham, takrorlashda ham qulay.',
          'В центре пишем главное понятие, от него отходят ветви: виды, свойства, формулы, применение. Большая тема помещается на один лист, и видно, что с чем связано. Удобно и в начале темы, и при повторении.',
          'The main idea goes in the centre and branches grow from it: types, properties, formulas, uses. A big topic fits on one page and the links become visible. It works both for starting a topic and for revision.',
        ),
        steps: [
          {
            title: t('Markaz', 'Центр', 'The centre'),
            text: t(
              'Doska yoki varaq o‘rtasiga mavzu nomi yoziladi',
              'В центре доски или листа пишем название темы',
              'The topic goes in the middle of the board or page',
            ),
          },
          {
            title: t('Shoxlar', 'Ветви', 'Branches'),
            text: t(
              'Mavzuga oid so‘zlar aytiladi va guruhlarga bo‘linadi',
              'Называем слова по теме и делим их на группы',
              'Students name related words and group them',
            ),
          },
          {
            title: t('Bog‘lanish', 'Связи', 'Links'),
            text: t(
              'Shoxlar orasidagi bog‘lanish chiziq bilan ko‘rsatiladi',
              'Связи между ветвями показываем линиями',
              'Lines show how the branches connect',
            ),
          },
          {
            title: t('Xulosa', 'Вывод', 'Summary'),
            text: t(
              'O‘quvchi tayyor klasterga qarab mavzuni o‘zi aytib beradi',
              'Ученик рассказывает тему сам, глядя на готовый кластер',
              'The student explains the topic using the finished cluster',
            ),
          },
        ],
        examples: [
          {
            title: t('Matematikada', 'В математике', 'In maths'),
            text: t(
              'Markazda “Uchburchak”. Shoxlarda turlari, elementlari va yuza formulalari turadi.',
              'В центре «Треугольник», на ветвях его виды, элементы и формулы площади.',
              '“Triangle” sits in the centre, with its types, parts and area formulas on the branches.',
            ),
          },
          {
            title: t('Informatikada', 'В информатике', 'In computer science'),
            text: t(
              'Markazda “Kompyuter”. Kiritish, chiqarish, xotira va dasturlar alohida shoxlarga ajratiladi.',
              'В центре «Компьютер», отдельные ветви для ввода, вывода, памяти и программ.',
              '“Computer” sits in the centre, with separate branches for input, output, memory and software.',
            ),
          },
        ],
        result: t(
          'O‘quvchi mavzuni alohida qoidalar emas, bir-biriga bog‘langan yaxlit bilim sifatida eslab qoladi.',
          'Ученик запоминает тему как связанное целое, а не как набор отдельных правил.',
          'Students remember the topic as one connected whole instead of separate rules.',
        ),
      },
      {
        title: t('B-B-B', 'З-Х-У', 'KWL'),
        text: t(
          'Bilaman, bilishni xohlayman, bildim',
          'Знаю, хочу узнать, узнал',
          'Know, want to know, learned',
        ),
        art: 'kwl',
        icon: 'table',
        details: t(
          'Varaq uch ustunga bo‘linadi. Dars boshida o‘quvchi nimani bilishini va nimani bilmoqchi ekanini yozadi, oxirida esa nimani bilib olganini to‘ldiradi. Shunda dars o‘quvchining savollaridan boshlanadi va har kim o‘z natijasini o‘zi ko‘radi.',
          'Лист делим на три столбца. В начале урока ученик пишет, что он уже знает и что хочет узнать, а в конце дополняет, что узнал. Урок начинается с вопросов учеников, и каждый сам видит свой результат.',
          'The page has three columns. At the start students write what they know and what they want to know, and at the end they fill in what they learned. The lesson starts from their own questions, and everyone sees their own progress.',
        ),
        steps: [
          {
            title: t('Bilaman', 'Знаю', 'Know'),
            text: t(
              'Mavzu haqida oldindan bilganlar yoziladi',
              'Записываем то, что уже известно по теме',
              'Students write what they already know about the topic',
            ),
          },
          {
            title: t('Bilishni xohlayman', 'Хочу узнать', 'Want to know'),
            text: t(
              'Savollar yoziladi, dars shu savollarga qarab boradi',
              'Записываем вопросы, урок строится вокруг них',
              'Questions are written down and the lesson follows them',
            ),
          },
          {
            title: t('Yangi mavzu', 'Новая тема', 'New material'),
            text: t(
              'Tushuntirish va mashqlar davomida javoblar topiladi',
              'Ответы находим во время объяснения и упражнений',
              'The answers come up during explanation and practice',
            ),
          },
          {
            title: t('Bildim', 'Узнал', 'Learned'),
            text: t(
              'Javoblar o‘z so‘zi bilan yoziladi va birinchi ustun bilan solishtiriladi',
              'Ответы записываем своими словами и сравниваем с первым столбцом',
              'Answers are written in their own words and compared with the first column',
            ),
          },
        ],
        examples: [
          {
            title: t('Matematikada', 'В математике', 'In maths'),
            text: t(
              '“Foizlar” mavzusi: chegirmani biladi, “20% oshib, 20% tushsa, narx o‘zgaradimi?” degan savolga darsda javob topadi.',
              'Тема «Проценты»: скидки уже знакомы, а ответ на вопрос «изменится ли цена, если её поднять и снизить на 20%?» находится на уроке.',
              'Percentages: discounts are familiar, but “does the price change if it goes up 20% and then down 20%?” is answered in the lesson.',
            ),
          },
          {
            title: t('Informatikada', 'В информатике', 'In computer science'),
            text: t(
              '“Internet” mavzusi: saytga kirishni biladi, manzil yozilganda nima bo‘lishini darsda bilib oladi.',
              'Тема «Интернет»: открывать сайты уже умеют, а что происходит после ввода адреса, узнают на уроке.',
              'The internet: students can open a site, and in the lesson they learn what happens after they type an address.',
            ),
          },
        ],
        result: t(
          'O‘quvchi o‘z bilimini o‘zi baholaydi, o‘qituvchi esa qaysi joyni yana tushuntirish kerakligini darrov ko‘radi.',
          'Ученик сам оценивает свои знания, а учитель сразу видит, что стоит объяснить ещё раз.',
          'Students assess their own knowledge, and the teacher sees at once what needs another explanation.',
        ),
      },
      {
        title: t('Loyiha metodi', 'Метод проектов', 'Project-based learning'),
        text: t(
          'Mustaqil izlanish va amaliy tajriba',
          'Самостоятельный поиск и практический опыт',
          'Independent research and hands-on experience',
        ),
        art: 'project',
        icon: 'layers',
        details: t(
          'O‘quvchilar kichik guruhda haqiqiy hayotdagi vazifani oladi va uni oxirigacha yetkazadi: rejalaydi, izlanadi, yaratadi va himoya qiladi. O‘qituvchi tayyor javob bermaydi, yo‘l ko‘rsatadi. Bilim shu yerda natijaga aylanadi.',
          'Ученики в небольшой группе берут задачу из реальной жизни и доводят её до конца: планируют, ищут, создают и защищают. Учитель не даёт готовых ответов, а направляет. Так знания становятся результатом.',
          'In small groups students take a real-life task and see it through: they plan, research, build and present. The teacher guides instead of giving ready answers. This is where knowledge turns into a result.',
        ),
        steps: [
          {
            title: t('Muammo', 'Проблема', 'The problem'),
            text: t(
              'Hayotdan bitta vazifa tanlanadi va natija qanday bo‘lishi kelishiladi',
              'Выбираем задачу из жизни и договариваемся, каким будет результат',
              'The group picks a real task and agrees what the result should be',
            ),
          },
          {
            title: t('Reja', 'План', 'The plan'),
            text: t(
              'Ishlar bo‘linadi, har kimning vazifasi va muddati yoziladi',
              'Делим работу, записываем задачи и сроки каждого',
              'The work is divided and everyone gets a task and a deadline',
            ),
          },
          {
            title: t('Yaratish', 'Создание', 'Building'),
            text: t(
              'Ma’lumot yig‘iladi, mahsulot qilinadi va sinab ko‘riladi',
              'Собираем данные, делаем продукт и проверяем его',
              'Data is gathered, the product is built and tested',
            ),
          },
          {
            title: t('Himoya', 'Защита', 'Presenting'),
            text: t(
              'Guruh natijasini ko‘rsatadi va savollarga javob beradi',
              'Группа показывает результат и отвечает на вопросы',
              'The group shows the result and answers questions',
            ),
          },
        ],
        examples: [
          {
            title: t('Matematikada', 'В математике', 'In maths'),
            text: t(
              'Sinf xonasini ta’mirlash smetasi: yuza, foiz va narxlar bitta haqiqiy hisobda uchrashadi.',
              'Смета ремонта класса: площадь, проценты и цены встречаются в одном настоящем расчёте.',
              'A budget for repainting the classroom brings area, percentages and prices into one real calculation.',
            ),
          },
          {
            title: t('Informatikada', 'В информатике', 'In computer science'),
            text: t(
              'Sinf uchun kichik sayt: bir guruh matn yozadi, biri dizayn qiladi, biri kod yozadi.',
              'Небольшой сайт класса: одни пишут тексты, другие делают дизайн, третьи пишут код.',
              'A small class website: some write the text, some design it and some write the code.',
            ),
          },
        ],
        result: t(
          'O‘quvchining qo‘lida ko‘rsatadigan ishi qoladi, jamoada ishlash va natijani tushuntirish ko‘nikmasi shakllanadi.',
          'У ученика остаётся работа, которую можно показать, и навык работать в команде и объяснять результат.',
          'Students finish with work they can show, and learn to work in a team and explain their results.',
        ),
      },
    ],
  },
  scores: {
    sat: {
      score: 790,
      min: 200,
      max: 800,
      title: t(
        'SAT Math: eng yuqori balldan atigi 10 ball kam',
        'SAT Math: всего 10 баллов до максимума',
        'SAT Math: just 10 points short of the maximum',
      ),
      text: t(
        'SAT oliygohga kirish uchun topshiriladigan xalqaro imtihon. Uning matematika bo‘limini imtihon topshirgan odam sifatida bilaman: savollar qanday tuzilgan, vaqt qayerda ketadi, xato qayerda qilinadi.',
        'SAT это международный экзамен для поступления в вуз. Я знаю его математический раздел изнутри: как построены вопросы, на что уходит время и где чаще всего ошибаются.',
        'The SAT is an international exam for university admission. I know its maths section from the test-taker’s side: how questions are built, where time goes and where people slip.',
      ),
      percentile: t('99-persentil', '99-й процентиль', '99th percentile'),
      percentileText: t(
        'Matematika ballim 12-sinf topshiruvchilarining 99 foizi bilan teng yoki ulardan yuqori. To‘rtala matematika yo‘nalishi ham eng yuqori oraliqda. Imtihon sanasi: 2026-yil 2-may.',
        'Мой балл по математике не ниже, чем у 99% сдающих из 12-х классов. Все четыре математических раздела в высшем диапазоне. Дата экзамена: 2 мая 2026 года.',
        'My maths score is level with or above 99% of 12th-grade test takers. All four maths domains are in the top band. Tested on 2 May 2026.',
      ),
      image: '/images/sat-matematika.png',
      link: SAT_LINK,
      button: t(
        'SAT sertifikatini ko‘rish',
        'Посмотреть сертификат SAT',
        'See the SAT certificate',
      ),
    },
    ielts: {
      score: 6,
      title: t(
        'IELTS 6.0: ingliz tili ish quroli',
        'IELTS 6.0: английский для работы',
        'IELTS 6.0: English for work',
      ),
      skills: [
        { name: 'Listening', score: 6 },
        { name: 'Reading', score: 6 },
        { name: 'Writing', score: 6.5 },
        { name: 'Speaking', score: 5.5 },
      ],
      text: t(
        'IELTS shkalasida 6 ball “competent user”, CEFR bo‘yicha B2 daraja. Matematikadagi 790 bilan kuchli juftlik: SAT masalalari ingliz tilida yoziladi, men ularni o‘zbek yoki rus tilida tushuntirib beraman.',
        'По шкале IELTS 6 баллов означают “competent user”, уровень B2 по CEFR. Сильное сочетание с 790 по математике: задачи SAT написаны на английском, а я объясняю их на узбекском или русском.',
        'On the IELTS scale, band 6 is a “competent user”, CEFR level B2. A strong pair with 790 in maths: SAT problems are written in English, and I explain them in Uzbek or Russian.',
      ),
      image: '/images/ielts-ballar.png',
      button: t(
        'IELTS natijasini ko‘rish',
        'Посмотреть результат IELTS',
        'See the IELTS results',
      ),
    },
    others: [],
  },
  education: {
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
        photo: '/images/milliy-universitet.jpg',
        logo: '/images/milliy-logo.jpg',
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
        photo: '/images/tatu-bino.jpg',
        logo: '/images/tatu-logo.jpg',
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
        image: '/images/pedagogik-markaz.jpg',
        caption: t(
          'Toshkent viloyati pedagogik mahorat markazi',
          'Центр педагогического мастерства Ташкентской области',
          'Tashkent Region Pedagogical Skills Centre',
        ),
      },
      {
        image: '/images/najot-talim-markazi.jpg',
        caption: t(
          'Najot Ta’lim o‘quv markazi binosi',
          'Здание учебного центра Najot Ta’lim',
          'The Najot Ta’lim learning centre building',
        ),
      },
      {
        image: '/images/bitiruv-marosimi.jpg',
        caption: t(
          'Najot Ta’lim bitiruv marosimi',
          'Выпускная церемония Najot Ta’lim',
          'Najot Ta’lim graduation ceremony',
        ),
      },
    ],
  },
  experience: {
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
  },
  certificates: {
    title: t(
      'Sertifikat va hujjatlarim',
      'Сертификаты и документы',
      'Certificates and documents',
    ),
    cover: '/images/najot-talim-sertifikat.jpg',
    coverTitle: t(
      'Najot Ta’limda o‘qiganman',
      'Окончен курс в Najot Ta’lim',
      'I trained at Najot Ta’lim',
    ),
    coverText: t(
      'Najot Ta’lim markazining “Bootcamp Full Stack (NodeJS + VueJS)” kursini muvaffaqiyatli tamomlaganman. Sertifikat sanasi: 2024-yil 7-sentabr.',
      'Курс “Bootcamp Full Stack (NodeJS + VueJS)” в центре Najot Ta’lim успешно завершён. Дата сертификата: 7 сентября 2024 года.',
      'I completed the Bootcamp Full Stack (NodeJS + VueJS) course at the Najot Ta’lim centre. Certificate dated 7 September 2024.',
    ),
    items: [
      {
        title: t('SAT Math: 790 / 800'),
        text: t(
          'Matematika bo‘limi, 2026-yil 2-may',
          'Раздел математики, 2 мая 2026 года',
          'Mathematics section, 2 May 2026',
        ),
        icon: 'medal',
        image: '',
        link: SAT_LINK,
      },
      {
        title: t('IELTS: 6.0'),
        text: t(
          'Academic, 2025-yil 7-sentabr',
          'Academic, 7 сентября 2025 года',
          'Academic, 7 September 2025',
        ),
        icon: 'globe',
        image: '/images/ielts-ballar.png',
        link: '',
      },
      {
        title: t(
          'Malaka oshirish',
          'Повышение квалификации',
          'Professional development',
        ),
        text: t(
          'Toshkent viloyati pedagogik mahorat markazi',
          'Центр педагогического мастерства Ташкентской области',
          'Tashkent Region Pedagogical Skills Centre',
        ),
        icon: 'book',
        image: '',
        link: drive('1A7QlWyhJRxWMW2HhFR6tnGTD5uSItM8R'),
      },
      {
        title: t('Full-Stack Bootcamp (NodeJS + VueJS)'),
        text: t(
          'Najot Ta’lim, 2024-yil 7-sentabr',
          'Najot Ta’lim, 7 сентября 2024 года',
          'Najot Ta’lim, 7 September 2024',
        ),
        icon: 'code',
        image: '/images/najot-talim-sertifikat.jpg',
        link: '',
      },
    ],
  },
  extra: { sections: [] },
  contact: {
    title: t(
      'O‘qituvchi kerakmi? Gaplashaylik',
      'Нужен учитель? Давайте поговорим',
      'Looking for a teacher? Let’s talk',
    ),
    text: t(
      'Bo‘sh ish o‘rni, suhbat yoki sinov darsi bo‘yicha qo‘ng‘iroq qiling yoki yozing.',
      'Звоните или пишите по поводу вакансии, собеседования или пробного урока.',
      'Call or write to me about a vacancy, an interview or a trial lesson.',
    ),
    subjects: [
      { text: t('Ishga taklif', 'Предложение работы', 'Job offer') },
      { text: t('Suhbatga chaqirish', 'Собеседование', 'Interview') },
      { text: t('Sinov darsi', 'Пробный урок', 'Trial lesson') },
      { text: t('Boshqa savol', 'Другой вопрос', 'Another question') },
    ],
  },
  seo: {
    title: t(
      'Bekzod Toxtamuratov, matematika o‘qituvchisi, SAT Math 790',
      'Бекзод Тохтамуратов, учитель математики, SAT Math 790',
      'Bekzod Toxtamuratov, maths teacher, SAT Math 790',
    ),
    description: t(
      'Toshkentdagi matematika va informatika o‘qituvchisi. SAT Math 790/800, IELTS 6.0, maktabda 4 o‘quv yili tajriba. Rezyume, sertifikatlar va aloqa.',
      'Учитель математики и информатики в Ташкенте. SAT Math 790/800, IELTS 6.0, 4 учебных года опыта в школе. Резюме, сертификаты и контакты.',
      'Maths and informatics teacher in Tashkent. SAT Math 790/800, IELTS 6.0, 4 academic years of school experience. CV, certificates and contacts.',
    ),
    image: '/images/ulashish.jpg',
    siteUrl: '',
    google: '',
    yandex: '',
  },
  ui: {
    nav: {
      about: t('Men haqimda', 'Обо мне', 'About me'),
      subjects: t('Fanlar', 'Предметы', 'Subjects'),
      methods: t('Metodlar', 'Методы', 'Methods'),
      scores: t('Natijalar', 'Результаты', 'Scores'),
      education: t('Ta’lim', 'Образование', 'Education'),
      experience: t('Tajriba', 'Опыт', 'Experience'),
      certificates: t('Sertifikatlar', 'Сертификаты', 'Certificates'),
      contact: t('Aloqa', 'Контакты', 'Contact'),
    },
    buttons: {
      invite: t(
        'Ishga taklif qilish',
        'Пригласить на работу',
        'Invite me to work',
      ),
      downloadCv: t(
        'Rezyumeni yuklab olish',
        'Скачать резюме',
        'Download my CV',
      ),
      enlarge: t('Kattalashtirib ko‘rish', 'Увеличить', 'Tap to enlarge'),
      open: t('Batafsil', 'Подробнее', 'See more'),
      close: t('Yopish', 'Закрыть', 'Close'),
    },
    form: {
      name: t('Ismingiz', 'Ваше имя', 'Your name'),
      organization: t(
        'Maktab yoki markaz',
        'Школа или центр',
        'School or centre',
      ),
      contact: t(
        'Telefon yoki Telegram',
        'Телефон или Telegram',
        'Your phone or Telegram',
      ),
      subject: t('Mavzu', 'Тема', 'Subject'),
      text: t('Xabar', 'Сообщение', 'Message'),
      send: t('Xabar yuborish', 'Отправить сообщение', 'Send message'),
      sending: t('Yuborilyapti…', 'Отправляется…', 'Sending…'),
      sent: t(
        'Xabaringiz yuborildi. Siz qoldirgan raqam yoki Telegram orqali javob beraman.',
        'Сообщение отправлено. Отвечу по телефону или в Telegram, которые вы указали.',
        'Your message is sent. I’ll reply to the phone or Telegram you left.',
      ),
      failed: t(
        'Xabar yuborilmadi. Uni Telegramda yuboring:',
        'Сообщение не отправлено. Отправьте его в Telegram:',
        'The message wasn’t sent. Send it in Telegram:',
      ),
      tooMany: t(
        'Ketma-ket ko‘p xabar yuborildi. Bir daqiqadan keyin urinib ko‘ring yoki Telegramda yozing:',
        'Слишком много сообщений подряд. Попробуйте через минуту или напишите в Telegram:',
        'Too many messages in a row. Try again in a minute or write in Telegram:',
      ),
    },
  },
};
