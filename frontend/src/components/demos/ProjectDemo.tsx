import { useState } from 'react'
import { useLanguage, type Text } from '../../i18n'
import { Icon } from '../Icon'

const STAGES: Text[] = [
  { uz: 'Muammo', ru: 'Проблема', en: 'Problem' },
  { uz: 'Reja', ru: 'План', en: 'Plan' },
  { uz: 'Yaratish', ru: 'Создание', en: 'Build' },
  { uz: 'Himoya', ru: 'Защита', en: 'Present' },
]
const PROJECTS: { title: Text; work: Text[] }[] = [
  {
    title: { uz: 'Sinf uchun sayt', ru: 'Сайт класса', en: 'A class website' },
    work: [
      { uz: 'Dars jadvali va e’lonlar har joyda yozilgan, topish qiyin.', ru: 'Расписание и объявления разбросаны, их трудно найти.', en: 'The timetable and notices are scattered and hard to find.' },
      { uz: 'Sahifalar chiziladi: jadval, e’lonlar, suratlar. Ishlar bo‘linadi.', ru: 'Рисуем страницы: расписание, объявления, фото. Делим работу.', en: 'Pages are sketched: timetable, notices, photos. Work is divided.' },
      { uz: 'HTML va CSS yoziladi, telefonda ochib tekshiriladi.', ru: 'Пишем HTML и CSS, проверяем на телефоне.', en: 'HTML and CSS are written and tested on a phone.' },
      { uz: 'Guruh saytni sinfga ko‘rsatadi va savollarga javob beradi.', ru: 'Группа показывает сайт классу и отвечает на вопросы.', en: 'The group shows the site to the class and takes questions.' },
    ],
  },
  {
    title: { uz: 'Ta’mirlash smetasi', ru: 'Смета ремонта', en: 'A repainting budget' },
    work: [
      { uz: 'Sinf devorini bo‘yash uchun qancha pul kerak?', ru: 'Сколько нужно денег, чтобы покрасить стены класса?', en: 'How much would it cost to repaint the classroom walls?' },
      { uz: 'Kim o‘lchaydi, kim narx yig‘adi, kim hisoblaydi, kelishiladi.', ru: 'Решаем, кто измеряет, кто собирает цены, кто считает.', en: 'The group decides who measures, who finds prices and who calculates.' },
      { uz: 'Devor yuzi topiladi, eshik va derazalar ayriladi, bo‘yoq hisoblanadi.', ru: 'Находим площадь стен, вычитаем окна и двери, считаем краску.', en: 'Wall area is found, doors and windows are subtracted, paint is worked out.' },
      { uz: 'Jadval bilan ikki xil variant taqqoslab ko‘rsatiladi.', ru: 'Показываем таблицу и сравниваем два варианта.', en: 'Two options are compared in a table.' },
    ],
  },
  {
    title: { uz: 'Sinf statistikasi', ru: 'Статистика класса', en: 'Class statistics' },
    work: [
      { uz: 'O‘quvchilar maktabga qancha vaqtda yetib keladi?', ru: 'Сколько времени ученики добираются до школы?', en: 'How long does it take students to get to school?' },
      { uz: 'So‘rovnoma tuziladi va kimdan so‘ralishi belgilanadi.', ru: 'Составляем анкету и решаем, кого опросить.', en: 'A survey is written and the group decides whom to ask.' },
      { uz: 'Javoblar jadvalga kiritiladi, o‘rtacha va diagramma chiqariladi.', ru: 'Вносим ответы в таблицу, находим среднее и строим диаграмму.', en: 'Answers go into a spreadsheet, with an average and a chart.' },
      { uz: 'Xulosa diagramma bilan tushuntiriladi.', ru: 'Объясняем вывод по диаграмме.', en: 'The conclusion is explained with the chart.' },
    ],
  },
]

export function ProjectDemo() {
  const { t } = useLanguage()
  const [chosen, setChosen] = useState(0)
  const [stage, setStage] = useState(0)
  const { work } = PROJECTS[chosen]
  const finished = stage === STAGES.length

  return (
    <>
      <h3>{t({ uz: 'Loyihani tanlang', ru: 'Выберите проект', en: 'Choose a project' })}</h3>
      <div className="picks">
        {PROJECTS.map(({ title }, index) => (
          <button
            key={index}
            type="button"
            aria-pressed={index === chosen}
            onClick={() => {
              setChosen(index)
              setStage(0)
            }}
          >
            {t(title)}
          </button>
        ))}
      </div>
      <ol className="stages">
        {STAGES.map((title, index) => (
          <li key={index} className={index < stage ? 'done' : undefined} aria-current={index === stage ? 'step' : undefined}>
            <b>
              {index < stage && <Icon name="check" />}
              {t(title)}
            </b>
            {index <= stage && <p>{t(work[index])}</p>}
          </li>
        ))}
      </ol>
      <p role="status">
        {finished && t({ uz: 'Loyiha tayyor!', ru: 'Проект готов!', en: 'The project is complete!' })}
      </p>
      <button type="button" className="demo-button" onClick={() => setStage(finished ? 0 : stage + 1)}>
        {finished
          ? t({ uz: 'Qaytadan', ru: 'Сначала', en: 'Start again' })
          : t({ uz: 'Bosqich bajarildi', ru: 'Этап выполнен', en: 'Stage done' })}
      </button>
    </>
  )
}
