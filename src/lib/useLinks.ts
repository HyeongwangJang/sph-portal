import { useCallback, useEffect, useState } from 'react'
import { linksApi } from './api'
import type { CreateLinkInput, Link, LinkType, UpdateLinkInput } from './types'

const KNOWN_TYPES = new Set<string>([
  'webpage',
  'drive',
  'notion',
  'github',
  'slack',
  'figma',
  'youtube',
  'docs',
  'monday',
  'other',
])

function toKnownType(raw: string): LinkType {
  return KNOWN_TYPES.has(raw) ? (raw as LinkType) : 'other'
}

function normalizeLink(link: Link): Link {
  return { ...link, type: toKnownType(link.type) }
}

interface UseLinksResult {
  links: Link[]
  categories: string[]
  loading: boolean
  error: string | null
  createLink: (input: CreateLinkInput) => Promise<void>
  updateLink: (id: number, input: UpdateLinkInput) => Promise<void>
  deleteLink: (id: number) => Promise<void>
}

export function useLinks(): UseLinksResult {
  const [links, setLinks] = useState<Link[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    linksApi
      .getAll()
      .then((data) => setLinks(data.map(normalizeLink)))
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : '링크 데이터를 불러오지 못했습니다.')
      })
      .finally(() => setLoading(false))
  }, [])

  const createLink = useCallback(async (input: CreateLinkInput) => {
    const created = await linksApi.create(input)
    setLinks((prev) => [...prev, normalizeLink(created)])
  }, [])

  const updateLink = useCallback(async (id: number, input: UpdateLinkInput) => {
    const updated = await linksApi.update(id, input)
    setLinks((prev) => prev.map((l) => (l.id === id ? normalizeLink(updated) : l)))
  }, [])

  const deleteLink = useCallback(async (id: number) => {
    await linksApi.remove(id)
    setLinks((prev) => prev.filter((l) => l.id !== id))
  }, [])

  const categories = ['전체', ...Array.from(new Set(links.map((l) => l.category)))]

  return { links, categories, loading, error, createLink, updateLink, deleteLink }
}
