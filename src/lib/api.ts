import type { CreateLinkInput, Link, UpdateLinkInput } from './types'

const BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:3000'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...init?.headers },
    ...init,
  })
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText)
    throw new Error(`API ${init?.method ?? 'GET'} ${path} failed (${res.status}): ${text}`)
  }
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export const linksApi = {
  getAll: () => request<Link[]>('/links'),
  create: (data: CreateLinkInput) =>
    request<Link>('/links', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: UpdateLinkInput) =>
    request<Link>(`/links/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  remove: (id: number) => request<void>(`/links/${id}`, { method: 'DELETE' }),
}
