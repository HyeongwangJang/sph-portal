import { useEffect, useState } from 'react'
import type { LinksData, Link, LinkType } from './types'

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

interface UseLinksResult {
  links: Link[]
  categories: string[]
  loading: boolean
  error: string | null
}

export function useLinks(): UseLinksResult {
  const [links, setLinks] = useState<Link[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchLinks = async () => {
      const candidates = ['/links.json', '/links.example.json']
      let lastError: unknown = null

      for (const url of candidates) {
        const res = await fetch(url)
        if (res.ok) {
          const data = (await res.json()) as LinksData
          const normalized: Link[] = data.links.map((entry, index) => ({
            ...entry,
            id: `link-${index}`,
            type: toKnownType(entry.type),
          }))
          setLinks(normalized)
          return
        }
        lastError = new Error(`${url} 로드 실패`)
      }

      setError(
        lastError instanceof Error ? lastError.message : '링크 데이터를 불러오지 못했습니다.',
      )
    }

    fetchLinks()
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.')
      })
      .finally(() => setLoading(false))
  }, [])

  const categories = ['전체', ...Array.from(new Set(links.map((l) => l.category)))]

  return { links, categories, loading, error }
}
