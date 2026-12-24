import { t } from './text.js';

export const METHODS = {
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
};
