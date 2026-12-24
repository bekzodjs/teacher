// Saytni VS Code'siz ochadi. Windowsda "Saytni ochish.bat" ni ikki marta bosing.
import { exec, spawn, spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'

const root = import.meta.dirname
const [major, minor] = process.versions.node.split('.').map(Number)
if (major < 22 || (major === 22 && minor < 13))
  stop(`Node.js ${process.versions.node} eskirgan. https://nodejs.org dan yangisini o‘rnating.`)

/** Shu manzilda aynan bizning sayt ishlayaptimi? */
async function isOurSite(url) {
  try {
    const response = await fetch(`${url}/api/content`, { signal: AbortSignal.timeout(2000) })
    return 'person' in (await response.json())
  } catch {
    return false
  }
}

// `npm run dev` ishlab turgan bo‘lsa 5173, avval shu fayl bilan ochilgan bo‘lsa 3000.
for (const url of ['http://localhost:5173', 'http://localhost:3000'])
  if (await isOurSite(url)) {
    console.log('Sayt allaqachon ishlab turibdi.')
    open(url)
    process.exit()
  }

console.log('Sayt tayyorlanyapti. Birinchi marta bir necha daqiqa olishi mumkin...\n')
// Internet bo‘lmasa ham, paketlar avval o‘rnatilgan bo‘lsa, davom etaveramiz.
if (!npm('install --no-audit --no-fund') && !existsSync(`${root}/node_modules`))
  stop('Paketlar o‘rnatilmadi. Internetni tekshirib, qayta urinib ko‘ring.')
if (!npm('run build')) stop('Sayt yig‘ilmadi. Yuqoridagi yozuvni Claude’ga yuboring.')

let opened = false
let server
start()

/** Server kutilmaganda to‘xtasa, o‘zi qayta yonadi. Umuman yonmagan bo‘lsa, sababini ko‘rsatib to‘xtaydi. */
function start() {
  server = spawn(process.execPath, ['dist/main.js'], {
    cwd: `${root}/backend`,
    env: { ...process.env, PORT: '3000' },
    stdio: ['ignore', 'ignore', 'inherit'],
  })
  server.on('exit', () => {
    if (!opened) stop('Server to‘xtadi. Yuqoridagi yozuvni Claude’ga yuboring.')
    console.error('\nServer to‘xtab qoldi, qayta yoqilyapti...')
    setTimeout(start, 3000)
  })
}

const url = 'http://localhost:3000'
const deadline = Date.now() + 180_000
while (!(await isOurSite(url))) {
  if (Date.now() > deadline) {
    server.kill()
    stop('Server javob bermadi. 3000-port band bo‘lishi mumkin.')
  }
  await new Promise((resolve) => setTimeout(resolve, 300))
}
opened = true
open(url)
console.log(`\nSayt ochildi: ${url}\nBoshqaruv paneli: ${url}/admin\n\nBu oynani yopsangiz, sayt to‘xtaydi.`)

function npm(command) {
  return spawnSync(`npm ${command}`, { cwd: root, shell: true, stdio: 'inherit' }).status === 0
}

function open(url) {
  const command = { win32: 'start ""', darwin: 'open' }[process.platform] ?? 'xdg-open'
  exec(`${command} ${url}`)
}

function stop(message) {
  console.error(`\n${message}`)
  process.exit(1)
}
