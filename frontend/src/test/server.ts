import { vi } from 'vitest'

type Answer = { status?: number; body?: unknown }

/**
 * Backend o‘rnida javob beradi. Kalit: "GET /api/content".
 * Ro‘yxatda yo‘q so‘rov kelsa, test yiqiladi.
 */
export function fakeServer(answers: Record<string, Answer | (() => Answer | Promise<Answer>)>) {
  const fetch = vi.fn(async (url: string, init: RequestInit = {}) => {
    const request = `${init.method ?? 'GET'} ${url}`
    const found = answers[request]
    if (!found) throw new Error(`Kutilmagan so‘rov: ${request}`)
    const { status = 200, body } = typeof found === 'function' ? await found() : found
    return new Response(body === undefined ? null : JSON.stringify(body), { status })
  })
  vi.stubGlobal('fetch', fetch)
  return {
    answers,
    requests: () => fetch.mock.calls.map(([url, init]) => `${init?.method ?? 'GET'} ${url}`),
    /** Shu so‘rovning oxirgi chaqiruvida yuborilgan sozlamalar. */
    sent: (request: string) =>
      fetch.mock.calls.findLast(([url, init]) => `${init?.method ?? 'GET'} ${url}` === request)?.[1],
  }
}
