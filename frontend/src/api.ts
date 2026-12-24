import type { Content } from './content'

export type NewMessage = {
  name: string
  organization: string
  contact: string
  subject: string
  text: string
  website: string
}

export type Message = Omit<NewMessage, 'website'> & {
  id: number
  isRead: boolean
  createdAt: string
}

export type NewReview = {
  name: string
  start: string
  result: string
  text: string
  contact: string
  agreed: boolean
  website: string
}

/** O‘quvchi yuborgan, saytga hali chiqmagan fikr. */
export type PendingReview = Omit<NewReview, 'agreed' | 'website'> & { id: number; createdAt: string }

export type FieldErrors = Record<string, string>

export class ApiError extends Error {
  readonly status: number
  /** Bo‘lim saqlanmaganda: "jobs.0.role.uz" => xato matni. */
  readonly fields: FieldErrors
  constructor(status: number, fields: FieldErrors = {}) {
    super(`API ${status} qaytardi`)
    this.status = status
    this.fields = fields
  }
}

async function request(path: string, init: RequestInit = {}): Promise<Response> {
  const response = await fetch(`/api${path}`, init)
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new ApiError(response.status, body?.errors)
  }
  return response
}

const json = { 'Content-Type': 'application/json' }
const auth = (token: string) => ({ Authorization: `Bearer ${token}` })

/** `ready`: login va parol qo‘yilgan. `canSetUp`: ularni shu kompyuterdan qo‘ysa bo‘ladi. */
export type AuthStatus = { ready: boolean; canSetUp: boolean }

export async function fetchAuthStatus(): Promise<AuthStatus> {
  return (await request('/auth')).json()
}

async function openSession(path: string, login: string, password: string): Promise<string> {
  const init = { method: 'POST', headers: json, body: JSON.stringify({ login, password }) }
  return (await (await request(path, init)).json()).token
}

export const logIn = (login: string, password: string) => openSession('/auth/login', login, password)
export const setUpAdmin = (login: string, password: string) => openSession('/auth/setup', login, password)

export async function logOut(token: string): Promise<void> {
  await request('/auth/logout', { method: 'POST', headers: auth(token) })
}

export async function fetchContent(): Promise<Content> {
  return (await request('/content')).json()
}

export async function sendMessage(message: NewMessage): Promise<void> {
  await request('/messages', { method: 'POST', headers: json, body: JSON.stringify(message) })
}

export async function fetchSchema<Section>(token: string): Promise<Section[]> {
  return (await request('/content/schema', { headers: auth(token) })).json()
}

export async function saveSection<Data>(token: string, section: string, data: Data): Promise<Data> {
  const response = await request(`/content/${section}`, {
    method: 'PUT',
    headers: { ...json, ...auth(token) },
    body: JSON.stringify(data),
  })
  return response.json()
}

export type Version<Data> = { id: number; data: Data; replacedAt: string }

/** Bo‘limning avvalgi holatlari, yangisi birinchi. */
export async function fetchVersions<Data>(token: string, section: string): Promise<Version<Data>[]> {
  return (await request(`/content/${section}/versions`, { headers: auth(token) })).json()
}

export async function restoreVersion<Data>(token: string, section: string, id: number): Promise<Data> {
  const path = `/content/${section}/versions/${id}/restore`
  return (await request(path, { method: 'POST', headers: auth(token) })).json()
}

export type BackupStatus = { folder: string; count: number; lastAt: string | null }

export async function fetchBackups(token: string): Promise<BackupStatus> {
  return (await request('/backups', { headers: auth(token) })).json()
}

export async function createBackup(token: string): Promise<BackupStatus> {
  return (await request('/backups', { method: 'POST', headers: auth(token) })).json()
}

export async function uploadFile(token: string, file: Blob): Promise<string> {
  const body = new FormData()
  body.append('file', file)
  const response = await request('/uploads', { method: 'POST', headers: auth(token), body })
  return (await response.json()).url
}

export async function fetchMessages(token: string): Promise<Message[]> {
  return (await request('/messages', { headers: auth(token) })).json()
}

export async function setMessageRead(token: string, id: number, isRead: boolean): Promise<Message> {
  const response = await request(`/messages/${id}`, {
    method: 'PATCH',
    headers: { ...json, ...auth(token) },
    body: JSON.stringify({ isRead }),
  })
  return response.json()
}

export async function deleteMessage(token: string, id: number): Promise<void> {
  await request(`/messages/${id}`, { method: 'DELETE', headers: auth(token) })
}

export async function sendReview(review: NewReview): Promise<void> {
  await request('/reviews', { method: 'POST', headers: json, body: JSON.stringify(review) })
}

export async function fetchReviews(token: string): Promise<PendingReview[]> {
  return (await request('/reviews', { headers: auth(token) })).json()
}

/** Fikrni saytga chiqaradi va "O‘quvchilar fikri" bo‘limining yangi holatini qaytaradi. */
export async function approveReview<Data>(token: string, id: number): Promise<Data> {
  return (await request(`/reviews/${id}/approve`, { method: 'POST', headers: auth(token) })).json()
}

export async function deleteReview(token: string, id: number): Promise<void> {
  await request(`/reviews/${id}`, { method: 'DELETE', headers: auth(token) })
}
