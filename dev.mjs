// `npm run dev`: backend va frontendni birga yoqadi, sayt http://localhost:5173 da ochiladi.
import { spawn } from 'node:child_process'
import { checkNode, isOurSite, isPortFree, missingPackages, npm, open, root, stop } from './umumiy.mjs'

const url = 'http://localhost:5173'
checkNode()

if (await isOurSite(url)) {
  console.log(`Sayt allaqachon ishlab turibdi: ${url}`)
  open(url)
  process.exit()
}
if (!(await isPortFree(5173)))
  stop(
    '5173-port band: uni boshqa loyiha ishlatyapti. O‘sha loyihaning terminalida Ctrl+C bosing yoki terminalni yoping, keyin "npm run dev" ni qayta yozing.',
  )

const missing = missingPackages()
if (missing.length) {
  console.log(`Yangi paketlar o‘rnatilyapti: ${missing.slice(0, 5).join(', ')}...\n`)
  if (!npm('install --no-audit --no-fund'))
    stop('Paketlar o‘rnatilmadi. Internetni tekshirib, qayta urinib ko‘ring.')
}

// 3000 band bo‘lsa (masalan, "Saytni ochish.bat" ochiq), backend keyingi bo‘sh portda yonadi.
let port = 3000
while (!(await isPortFree(port))) port++

const child = spawn('npm run dev:both', {
  cwd: root,
  shell: true,
  stdio: 'inherit',
  env: { ...process.env, PORT: String(port), SAYT_DEV_URL: url },
})
child.on('exit', (code) => process.exit(code ?? 1))
// Ctrl+C ni ikkala server ham oladi. Ular bazani to‘g‘ri yopib bo‘lguncha kutamiz.
process.on('SIGINT', () => {})

// Avval backendni kutamiz: Vite yonmagan backendga so‘rov yuborsa, terminal qizil xatolarga to‘ladi.
for (const address of [`http://localhost:${port}`, url])
  while (!(await isOurSite(address))) await new Promise((resolve) => setTimeout(resolve, 500))
console.log(`\n  Sayt tayyor:       ${url}\n  Boshqaruv paneli:  ${url}/admin\n  To‘xtatish:        Ctrl+C\n`)
open(url)
