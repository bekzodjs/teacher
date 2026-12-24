const art = {
  maths: (
    <>
      <path fill="#103772" d="M0 0h280v112H0z" />
      <path d="M20 92h240M110 12v90" stroke="#4a7fc4" strokeWidth="2" />
      <path d="M50 14c26 100 94 100 120 0" fill="none" stroke="#f8b936" strokeWidth="4" />
      <text x="164" y="78" fontFamily="Caveat,cursive" fontSize="25" fill="#fff">
        y = x²
      </text>
    </>
  ),
  informatics: (
    <>
      <path fill="#0a1c40" d="M0 0h280v112H0z" />
      <rect x="84" y="20" width="112" height="72" rx="10" fill="#4a7fc4" />
      <path
        d="m122 42-15 14 15 14m36-28 15 14-15 14m-12-34-12 40"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  sat: (
    <>
      <path fill="#17498f" d="M0 0h280v112H0z" />
      <text
        x="62"
        y="74"
        fontFamily="Plus Jakarta Sans,sans-serif"
        fontWeight="800"
        fontSize="50"
        fill="#fff"
      >
        SAT
      </text>
      <path d="m176 82 38-54 13 9-38 54-16 8z" fill="#f8b936" />
      <path d="m176 82 13 9-16 8z" fill="#fff" />
    </>
  ),
  book: (
    <>
      <path fill="#4a7fc4" d="M0 0h280v112H0z" />
      <path d="M140 38c-16-14-40-16-66-16v62c26 0 50 2 66 16 16-14 40-16 66-16V22c-26 0-50 2-66 16z" fill="#fdf6ec" />
      <path d="M140 38v62" stroke="#17498f" strokeWidth="3" />
      <path d="M90 42c12 1 24 3 34 8M90 58c12 1 24 3 34 8M190 42c-12 1-24 3-34 8M190 58c-12 1-24 3-34 8" fill="none" stroke="#f8b936" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  programming: (
    <>
      <path fill="#f8b936" d="M0 0h280v112H0z" />
      <rect x="62" y="22" width="156" height="100" rx="9" fill="#0a1c40" />
      <g strokeWidth="6" strokeLinecap="round">
        <path d="M80 48h34M96 80h30" stroke="#f8b936" />
        <path d="M126 48h56M96 64h64" stroke="#8fb2e2" />
        <path d="M138 80h40M80 96h22" stroke="#fff" />
      </g>
    </>
  ),
}

export function SubjectArt({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 280 112" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {art[name as keyof typeof art] ?? art.book}
    </svg>
  )
}

export function HeroShapes() {
  return (
    <svg className="blob" viewBox="0 0 800 640" preserveAspectRatio="none" aria-hidden="true">
      <path d="M190 0C40 160-60 420 130 640H800V0z" fill="var(--shape)" />
      <path d="M300 0C150 130 60 420 330 530c190 78 370-10 470-120V0z" fill="#4a7fc4" />
      <path d="M350 0C190 150 130 400 360 490c180 70 350-20 440-150V0z" fill="#17498f" />
      <path d="M430 0C300 130 250 300 400 400c150 90 310 0 400-140V0z" fill="#103772" />
    </svg>
  )
}

export function Formulas() {
  return (
    <svg className="notes" viewBox="0 0 150 230" aria-hidden="true">
      <g fontFamily="Caveat,cursive" fontSize="31" fill="var(--pencil)">
        <text x="0" y="34">
          ∫ f(x) dx
        </text>
        <text x="0" y="92">
          a² + b² = c²
        </text>
      </g>
      <path d="M10 212V124l80 88zM10 200h12v12" fill="none" stroke="var(--pencil)" strokeWidth="2" />
    </svg>
  )
}
