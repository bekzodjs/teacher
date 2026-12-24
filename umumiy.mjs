// dev.mjs va saytni-ochish.mjs uchun umumiy yordamchilar. Faqat Node.js ning o‘zi kerak.
import { exec, spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { createServer } from 'node:net'

export const root = import.meta.dirname

export function checkNode(version = process.versions.node) {
  const [major, minor] = version.split('.').map(Number)
  if (major < 22 || (major === 22 && minor < 13))
    stop(`Node.js ${version} eskirgan. https://nodejs.org dan yangisini o‘rnating.`)
}

/** Shu manzilda aynan bizning sayt ishlayaptimi? */
export async function isOurSite(url) {
  try {
    const response = await fetch(`${url}/api/content`, { signal: AbortSignal.timeout(2000) })
    return 'person' in (await response.json())
  } catch {
    return false
  }
}

/** Kod yangilangach o‘rnatilmay qolgan yoki eskirgan paketlar. */
export function missingPackages(dir = root) {
  const read = (path) =>
    existsSync(`${dir}/${path}`) ? JSON.parse(readFileSync(`${dir}/${path}`, 'utf8')).packages : {}
  const installed = read('node_modules/.package-lock.json')
  return Object.entries(read('package-lock.json'))
    .filter(([path, { link, optional, devOptional, version }]) => {
      // Boshqa tizimlarga mo‘ljallangan paketlar bu kompyuterga o‘rnatilmaydi.
      if (!path.includes('node_modules/') || link || optional || devOptional) return false
      return installed[path]?.version !== version || !existsSync(`${dir}/${path}`)
    })
    .map(([path]) => path.split('node_modules/').at(-1))
}

/** Vite "localhost" ni, NestJS hamma manzilni tinglaydi: band portni ikkalasida ham tekshiramiz. */
export async function isPortFree(port) {
  for (const host of ['127.0.0.1', '::1', undefined])
    if ((await tryPort(port, host)) === 'EADDRINUSE') return false
  return true
}

function tryPort(port, host) {
  return new Promise((resolve) => {
    const server = createServer()
    server.once('error', (error) => resolve(error.code))
    server.listen(port, host, () => server.close(() => resolve('')))
  })
}

export function npm(command) {
  return spawnSync(`npm ${command}`, { cwd: root, shell: true, stdio: 'inherit' }).status === 0
}

export function open(url) {
  const command = { win32: 'start ""', darwin: 'open' }[process.platform] ?? 'xdg-open'
  exec(`${command} ${url}`)
}

export function stop(message) {
  console.error(`\n${message}`)
  process.exit(1)
}
