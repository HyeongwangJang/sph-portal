import type { CreateFeedPostInput, FeedPost, UpdateFeedPostInput } from './types'

const STORAGE_KEY = 'sph_feed'

interface StaticFeedPost {
  author: string
  content: string
  url?: string
  createdAt?: string
}

interface FeedData {
  posts: StaticFeedPost[]
}

async function loadFromStaticFile(): Promise<FeedPost[]> {
  const candidates = ['/feed.json', '/feed.example.json']
  for (const url of candidates) {
    const res = await fetch(url)
    if (!res.ok) continue
    const contentType = res.headers.get('content-type') ?? ''
    if (!contentType.includes('application/json')) continue
    const data = (await res.json()) as FeedData
    return data.posts.map((entry, index) => ({
      id: index + 1,
      author: entry.author,
      content: entry.content,
      url: entry.url,
      createdAt: entry.createdAt ?? new Date().toISOString(),
    }))
  }
  return []
}

function saveToStorage(posts: FeedPost[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
}

function loadFromStorage(): FeedPost[] | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as FeedPost[]
  } catch {
    return null
  }
}

export const feedApi = {
  async getAll(): Promise<FeedPost[]> {
    const stored = loadFromStorage()
    if (stored) return stored
    const posts = await loadFromStaticFile()
    saveToStorage(posts)
    return posts
  },

  async create(data: CreateFeedPostInput): Promise<FeedPost> {
    const posts = await this.getAll()
    const maxId = posts.reduce((max, p) => Math.max(max, p.id), 0)
    const newPost: FeedPost = {
      id: maxId + 1,
      author: data.author,
      content: data.content,
      url: data.url || undefined,
      createdAt: new Date().toISOString(),
    }
    saveToStorage([...posts, newPost])
    return newPost
  },

  async update(id: number, data: UpdateFeedPostInput): Promise<FeedPost> {
    const posts = await this.getAll()
    const post = posts.find((p) => p.id === id)
    if (!post) throw new Error(`피드 ID ${id}를 찾을 수 없습니다.`)
    const updated: FeedPost = {
      ...post,
      ...(data.author !== undefined && { author: data.author }),
      ...(data.content !== undefined && { content: data.content }),
      ...(data.url !== undefined && { url: data.url || undefined }),
    }
    saveToStorage(posts.map((p) => (p.id === id ? updated : p)))
    return updated
  },

  async remove(id: number): Promise<void> {
    const posts = await this.getAll()
    saveToStorage(posts.filter((p) => p.id !== id))
  },
}
