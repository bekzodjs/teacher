import type { ReactNode } from 'react'

/** Texnologiya sahifasining tepasidagi muharrir oynasida turadigan kod. */
const code: Partial<Record<string, string>> = {
  programming: 'function salom(ism) {\n  if (ism) {\n    print("Salom, " + ism)\n  }\n}\n\nsalom("Ali")',
  html: '<main>\n  <h1>Salom!</h1>\n  <p>Birinchi sahifam</p>\n  <a href="/dars">\n    Darsni boshlash\n  </a>\n</main>',
  css: '.karta {\n  display: grid;\n  gap: 16px;\n  padding: 24px;\n  border-radius: 20px;\n  background: #f8b936;\n}',
  javascript: "const ballar = [86, 94, 90]\n\nconst jami = ballar\n  .reduce((a, b) => a + b)\n\nconsole.log(\n  jami / ballar.length\n) // 90",
  typescript: 'type Talaba = {\n  ism: string\n  ball: number\n}\n\nconst ali: Talaba = {\n  ism: "Ali", ball: 90\n}',
  react: 'function Karta({ nom }) {\n  const [soni, setSoni] =\n    useState(0)\n\n  return <button>\n    {nom}: {soni}\n  </button>\n}',
  vue: '<script setup>\nconst ism = ref("Ali")\n</script>\n\n<template>\n  <input v-model="ism">\n  <p>Salom, {{ ism }}!</p>\n</template>',
  nextjs: 'app/\n  layout.tsx\n  page.tsx        /\n  kurslar/\n    page.tsx      /kurslar\n    [id]/\n      page.tsx    /kurslar/7',
  tailwind: '<div class="\n  grid gap-4 p-6\n  rounded-2xl\n  bg-white shadow-xl\n  md:grid-cols-3\n">',
  node: 'import { createServer }\n  from "node:http"\n\ncreateServer((req, res) => {\n  res.end("Salom!")\n}).listen(3000)',
  nestjs: '@Controller("darslar")\nexport class Darslar {\n  @Get(":id")\n  bitta(@Param("id") id) {\n    return this.topish(id)\n  }\n}',
  express: 'const app = express()\n\napp.get("/salom",\n  (req, res) => {\n    res.json({ ok: true })\n  })\n\napp.listen(3000)',
  postgresql: 'CREATE TABLE talaba (\n  id    serial PRIMARY KEY,\n  ism   text NOT NULL,\n  ball  int\n);\n\nSELECT ism FROM talaba;',
  docker: 'FROM node:24\nWORKDIR /app\nCOPY . .\nRUN npm install\nEXPOSE 3000\nCMD ["npm", "start"]',
  git: '$ git add .\n$ git commit -m "Forma"\n$ git push\n\n$ git log --oneline\na41c Forma\n9be2 Birinchi sahifa',
  python: 'def tub(n):\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return n > 1\n\nprint(tub(97))  # True',
  flutter: 'Widget build(context) {\n  return Scaffold(\n    body: Center(\n      child: Text("Salom!"),\n    ),\n  );\n}',
}

const cube = (x: number, y: number, top: string, left: string, right: string) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="m0-44 40 22L0 0l-40-22z" fill={top} />
    <path d="M-40-22 0 0v46l-40-22z" fill={left} />
    <path d="M40-22 0 0v46l40-22z" fill={right} />
  </g>
)

const scenes: Partial<Record<string, ReactNode>> = {
  maths: (
    <>
      <g fill="none" stroke="#8fb2e2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 214h196M138 40v196m0-196-7 10m7-10 7 10m91 164-10-7m10 7-10 7" />
        <path d="m290 82 52-26 46 22v58l-50 28-48-24zm0 0 48 24 50-28m-50 28v58" />
      </g>
      <path d="M66 58c22 206 122 206 144 0" fill="none" stroke="#f8b936" strokeWidth="6" strokeLinecap="round" />
      <g fill="#fff" fontFamily="Caveat,cursive" fontSize="38">
        <text x="206" y="52">a² + b² = c²</text>
        <text x="196" y="176" fill="#f8b936">y = x²</text>
      </g>
      <g transform="translate(286 158) rotate(12)">
        <rect width="98" height="124" rx="16" fill="#fdf6ec" />
        <rect x="14" y="14" width="70" height="26" rx="6" fill="#0a1c40" />
        <g fill="#4a7fc4">
          {[0, 1, 2].flatMap((row) =>
            [0, 1, 2].map((column) => (
              <rect
                key={`${row}${column}`}
                x={14 + column * 25}
                y={50 + row * 22}
                width="20"
                height="16"
                rx="5"
                fill={row === 2 && column === 2 ? '#f8b936' : undefined}
              />
            )),
          )}
        </g>
      </g>
    </>
  ),
  informatics: (
    <>
      {cube(300, 90, '#fbe9c8', '#f8b936', '#d9961a')}
      {cube(364, 166, '#8fb2e2', '#4a7fc4', '#17498f')}
      {cube(234, 74, '#fdf6ec', '#c9d5e8', '#8fb2e2')}
      <rect x="58" y="112" width="214" height="136" rx="14" fill="#061330" stroke="#8fb2e2" strokeWidth="5" />
      <path d="M36 262h258l-16 22H52z" fill="#c9d5e8" />
      <path d="m132 154-28 26 28 26m66-52 28 26-28 26m-22-66-22 80" fill="none" stroke="#f8b936" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  sat: (
    <>
      <g transform="translate(110 34) rotate(-5)">
        <path d="M22 0h156l46 44v196a22 22 0 0 1-22 22H22a22 22 0 0 1-22-22V22A22 22 0 0 1 22 0z" fill="#fffdf9" />
        <path d="M178 0v24a20 20 0 0 0 20 20h26z" fill="#fbe9c8" />
        <text x="26" y="88" fontFamily="Plus Jakarta Sans,sans-serif" fontWeight="800" fontSize="58" fill="#17498f">
          SAT
        </text>
        <g stroke="#c9d5e8" strokeWidth="10" strokeLinecap="round">
          <path d="M66 128h118M66 164h92M66 200h110" />
        </g>
        <g fill="none" stroke="#f8b936" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          <path d="m28 128 7 8 13-15M28 164l7 8 13-15M28 200l7 8 13-15" />
        </g>
      </g>
      <g transform="translate(300 234) rotate(35)">
        <path d="M-16-160h32V-8h-32z" fill="#f8b936" />
        <path d="M-16-178a16 16 0 0 1 32 0v18h-32z" fill="#c2452d" />
        <path d="M-16-8h32L0 28z" fill="#fbe9c8" />
        <path d="M-6 14H6L0 28z" fill="#0a1c40" />
      </g>
    </>
  ),
  book: (
    <>
      <path d="M210 84c-34-26-84-30-140-30v160c56 0 106 4 140 32 34-28 84-32 140-32V54c-56 0-106 4-140 30z" fill="#fdf6ec" />
      <path d="M210 84v162" stroke="#17498f" strokeWidth="5" />
      <path d="M100 94c28 2 54 6 78 18M100 134c28 2 54 6 78 18M320 94c-28 2-54 6-78 18M320 134c-28 2-54 6-78 18" fill="none" stroke="#f8b936" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
}

/** Fan sahifasining tepasidagi rasm: fanlarda chizma, texnologiyalarda kod oynasi. */
export function SubjectScene({ art }: { art: string }) {
  if (code[art])
    return (
      <div className="code-editor" aria-hidden="true">
        <i />
        <pre>{code[art]}</pre>
      </div>
    )
  return (
    <svg viewBox="0 0 420 300" aria-hidden="true">
      {scenes[art] ?? scenes.book}
    </svg>
  )
}
