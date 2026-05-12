import type { CreateLinkInput, Link, UpdateLinkInput } from './types'

const STORAGE_KEY = 'sph_links'

interface StaticLink {
  title: string
  description: string
  url: string
  type: string
  category: string
}

interface LinksData {
  links: StaticLink[]
}

async function loadFromStaticFile(): Promise<Link[]> {
  const candidates = ['/links.json', '/links.example.json']
  for (const url of candidates) {
    const res = await fetch(url)
    if (!res.ok) continue
    const contentType = res.headers.get('content-type') ?? ''
    if (!contentType.includes('application/json')) continue
    const data = (await res.json()) as LinksData
    return data.links.map((entry, index) => ({
      ...entry,
      id: index + 1,
      type: entry.type as Link['type'],
    }))
  }
  return []
}

function saveToStorage(links: Link[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(links))
}

function loadFromStorage(): Link[] | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as Link[]
  } catch {
    return null
  }
}

export const linksApi = {
  async getAll(): Promise<Link[]> {
    const stored = loadFromStorage()
    if (stored) return stored
    const links = await loadFromStaticFile()
    saveToStorage(links)
    return links
  },

  async create(data: CreateLinkInput): Promise<Link> {
    const links = await this.getAll()
    const maxId = links.reduce((max, l) => Math.max(max, l.id), 0)
    const newLink: Link = {
      id: maxId + 1,
      title: data.title,
      description: data.description ?? '',
      url: data.url,
      type: (data.type ?? 'webpage') as Link['type'],
      category: data.category,
    }
    saveToStorage([...links, newLink])
    return newLink
  },

  async update(id: number, data: UpdateLinkInput): Promise<Link> {
    const links = await this.getAll()
    const link = links.find((l) => l.id === id)
    if (!link) throw new Error(`링크 ID ${id}를 찾을 수 없습니다.`)
    const updated: Link = {
      ...link,
      ...(data.title !== undefined && { title: data.title }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.url !== undefined && { url: data.url }),
      ...(data.type !== undefined && { type: data.type as Link['type'] }),
      ...(data.category !== undefined && { category: data.category }),
    }
    saveToStorage(links.map((l) => (l.id === id ? updated : l)))
    return updated
  },

  async remove(id: number): Promise<void> {
    const links = await this.getAll()
    saveToStorage(links.filter((l) => l.id !== id))
  },
}
