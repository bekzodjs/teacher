/** Orqa fondagi yumshoq shakllar. Ranglari rejimga qarab almashadi. */
export const ContactShapes = () => (
  <div className="contact-shapes" aria-hidden="true">
    <i />
    <i />
    <svg viewBox="0 0 220 520" preserveAspectRatio="xMaxYMin meet">
      <path d="M220 0C120 60 84 170 132 290c30-96 60-140 88-160z" fill="var(--blue)" />
      <path d="M220 130c-28 20-58 64-88 160 12 90 50 150 88 176z" fill="var(--gold)" opacity=".38" />
    </svg>
  </div>
)

const PAGES = '#fdf6ec'

/** Muqovasi yumaloq, varaqlari ko‘rinib turgan yotiq kitob. */
const Book = ({ y, x, cover, edge }: { y: number; x: number; cover: string; edge: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M16 20 122-8 214 10 108 42z" fill={cover} />
    <path d="M16 20c-14 4-14 34 0 38l92 24V72L22 50c-6-2-6-18 0-20l86 22V42z" fill={edge} />
    <path d="M22 30c-6 2-6 18 0 20l86 22V52z" fill={PAGES} />
    <path d="M108 52l100-30v20L108 72z" fill="#ecdfcb" />
    <path d="M108 59l100-30M108 65l100-30M24 37l84 21M24 43l84 21" stroke="#cfbf9f" strokeWidth="1.2" fill="none" />
    <path d="M108 42l106-32v12L108 52zM108 72l106-32v10L108 82z" fill={edge} />
  </g>
)

/** Ustma-ust kitoblar va bitiruvchi qalpog‘i, sayt ranglarida. */
export const BooksAndCap = () => (
  <svg className="books-art" viewBox="0 0 280 270" aria-hidden="true">
    <circle cx="140" cy="135" r="130" fill="var(--glow)" />
    <ellipse cx="142" cy="246" rx="112" ry="13" fill="#0a1c40" opacity=".16" />
    <Book x={24} y={168} cover="#f8b936" edge="#d9961a" />
    <Book x={38} y={112} cover="#2f63ad" edge="#17498f" />
    <path d="M96 78v40c0 12 24 22 50 22s50-10 50-22V78z" fill="#17498f" />
    <path d="M96 78v40c0 12 24 22 50 22V78z" fill="#103772" />
    <path d="M143 28l104 34c4 1 4 4 0 5l-98 37c-2 1-5 1-7 0L38 69c-4-1-4-4 0-5z" fill="#4a7fc4" />
    <path d="M247 67v5l-98 37c-2 1-5 1-7 0L38 74v-5l104 35c2 1 5 1 7 0z" fill="#103772" />
    <path d="M145 63c22-4 58 4 66 12 5 6 5 20 5 34" fill="none" stroke="#f8b936" strokeWidth="4.5" strokeLinecap="round" />
    <ellipse cx="145" cy="64" rx="8" ry="4.5" fill="#f8b936" />
    <path d="M211 106h10l4 28h-18z" fill="#f8b936" />
    <path d="M210 112h12" stroke="#d9961a" strokeWidth="3" />
  </svg>
)
