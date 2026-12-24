import { describe, expect, it, vi } from 'vitest'
import * as api from './api'
import { fakeServer } from './test/server'

const message = { name: 'A', organization: '', contact: 'B', subject: 'C', text: 'D', website: '' }

describe('so‘rovlar', () => {
  it.each([
    ['GET /api/content/schema', () => api.fetchSchema('sir')],
    ['PUT /api/content/hero', () => api.saveSection('sir', 'hero', { a: 1 }), { a: 1 }],
    ['GET /api/content/hero/versions', () => api.fetchVersions('sir', 'hero')],
    ['POST /api/content/hero/versions/7/restore', () => api.restoreVersion('sir', 'hero', 7)],
    ['GET /api/backups', () => api.fetchBackups('sir')],
    ['POST /api/backups', () => api.createBackup('sir')],
    ['GET /api/messages', () => api.fetchMessages('sir')],
    ['PATCH /api/messages/3', () => api.setMessageRead('sir', 3, true), { isRead: true }],
  ] as [string, () => Promise<unknown>, object?][])('%s token bilan yuboriladi', async (request, call, body) => {
    const server = fakeServer({ [request]: { body: { javob: 1 } } })
    expect(await call()).toEqual({ javob: 1 })
    const { headers, body: sent } = server.sent(request)!
    expect(headers).toMatchObject({ Authorization: 'Bearer sir' })
    if (body) {
      expect(headers).toMatchObject({ 'Content-Type': 'application/json' })
      expect(JSON.parse(sent as string)).toEqual(body)
    }
  })

  it('mehmon so‘rovlarida token yo‘q', async () => {
    const server = fakeServer({
      'GET /api/content': { body: { hero: 1 } },
      'POST /api/messages': { status: 201, body: { ok: true } },
    })
    expect(await api.fetchContent()).toEqual({ hero: 1 })
    await api.sendMessage(message)
    const { headers, body } = server.sent('POST /api/messages')!
    expect(headers).toEqual({ 'Content-Type': 'application/json' })
    expect(JSON.parse(body as string)).toEqual(message)
  })

  it.each([
    ['login', api.logIn],
    ['setup', api.setUpAdmin],
  ])('%s token qaytaradi', async (path, call) => {
    const request = `POST /api/auth/${path}`
    const server = fakeServer({ [request]: { body: { token: 'sir' } } })
    expect(await call('bekzod', 'uzun-parol')).toBe('sir')
    expect(JSON.parse(server.sent(request)!.body as string)).toEqual({ login: 'bekzod', password: 'uzun-parol' })
  })

  it('fayl "file" nomi bilan ketadi va manzili qaytadi', async () => {
    const server = fakeServer({ 'POST /api/uploads': { status: 201, body: { url: '/uploads/a.webp' } } })
    expect(await api.uploadFile('sir', new Blob(['rasm']))).toBe('/uploads/a.webp')
    const { body, headers } = server.sent('POST /api/uploads')!
    expect((body as FormData).get('file')).toBeInstanceOf(Blob)
    // Content-Type ni brauzer o‘zi qo‘yadi, biz yozsak, fayl chegarasi yo‘qoladi.
    expect(headers).toEqual({ Authorization: 'Bearer sir' })
  })

  it('javobi bo‘sh 204 ham xato emas', async () => {
    fakeServer({ 'DELETE /api/messages/3': { status: 204 } })
    await expect(api.deleteMessage('sir', 3)).resolves.toBeUndefined()
  })
})

describe('xatolar', () => {
  it('holat va maydon xatolari ApiError ga tushadi', async () => {
    fakeServer({ 'PUT /api/content/hero': { status: 400, body: { errors: { 'title.uz': 'Bo‘sh' } } } })
    const error = await api.saveSection('sir', 'hero', {}).catch((reason) => reason)
    expect(error).toBeInstanceOf(api.ApiError)
    expect(error).toMatchObject({ status: 400, fields: { 'title.uz': 'Bo‘sh' } })
  })

  it('javob JSON bo‘lmasa ham holat yo‘qolmaydi', async () => {
    vi.stubGlobal('fetch', async () => new Response('<h1>Bad gateway</h1>', { status: 502 }))
    await expect(api.fetchContent()).rejects.toMatchObject({ status: 502, fields: {} })
  })

  it('internet yo‘q bo‘lsa, fetch xatosi o‘zicha chiqadi', async () => {
    vi.stubGlobal('fetch', () => Promise.reject(new TypeError('Failed to fetch')))
    await expect(api.fetchContent()).rejects.toThrow(TypeError)
  })
})
