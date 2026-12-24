import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, describe, it } from 'node:test'
import { isOurSite, isPortFree, missingPackages } from './umumiy.mjs'

const dir = mkdtempSync(join(tmpdir(), 'bekzod-paket-'))
after(() => rmSync(dir, { recursive: true }))

const listen = async (answer, host) => {
  const server = createServer((_request, response) => response.end(answer))
  await new Promise((resolve) => server.listen(0, host, resolve))
  after(() => server.close())
  return server.address().port
}

describe('missingPackages', () => {
  const lock = (path, packages) => writeFileSync(join(dir, path), JSON.stringify({ packages }))
  const install = (name) => mkdirSync(join(dir, 'node_modules', name), { recursive: true })

  it('hech narsa o‘rnatilmagan bo‘lsa, hammasini aytadi', () => {
    lock('package-lock.json', {
      '': {},
      backend: { version: '1.0.0' },
      'node_modules/backend': { link: true },
      'node_modules/pg': { version: '8.0.0' },
      'node_modules/@nestjs/core': { version: '12.0.0' },
      'node_modules/sharp-mac': { version: '1.0.0', optional: true },
    })
    assert.deepEqual(missingPackages(dir), ['pg', '@nestjs/core'])
  })

  it('eskirgan va papkasi yo‘qolgan paketni topadi, hammasi joyida bo‘lsa jim turadi', () => {
    install('pg')
    const core = { 'node_modules/@nestjs/core': { version: '12.0.0' } }
    lock('node_modules/.package-lock.json', { 'node_modules/pg': { version: '7.0.0' }, ...core })
    assert.deepEqual(missingPackages(dir), ['pg', '@nestjs/core'])
    install('@nestjs/core')
    lock('node_modules/.package-lock.json', { 'node_modules/pg': { version: '8.0.0' }, ...core })
    assert.deepEqual(missingPackages(dir), [])
  })
})

describe('isPortFree', () => {
  for (const host of ['127.0.0.1', undefined])
    it(`${host ?? 'hamma manzil'} band bo‘lsa, port band`, async () => {
      assert.equal(await isPortFree(await listen('', host)), false)
    })

  it('bo‘sh portni taniydi', async () => {
    const server = createServer()
    await new Promise((resolve) => server.listen(0, resolve))
    const { port } = server.address()
    await new Promise((resolve) => server.close(resolve))
    assert.equal(await isPortFree(port), true)
  })
})

describe('isOurSite', () => {
  it('faqat o‘zimizning saytni taniydi', async () => {
    assert.equal(await isOurSite(`http://127.0.0.1:${await listen('{"person":{}}')}`), true)
    assert.equal(await isOurSite(`http://127.0.0.1:${await listen('<h1>Boshqa loyiha</h1>')}`), false)
    assert.equal(await isOurSite('http://127.0.0.1:1'), false)
  })
})
