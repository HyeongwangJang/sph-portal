import { useCallback, useEffect, useState } from 'react'
import { feedApi } from './feedApi'
import type { CreateFeedPostInput, FeedPost, UpdateFeedPostInput } from './types'

interface UseFeedResult {
  posts: FeedPost[]
  loading: boolean
  error: string | null
  createPost: (input: CreateFeedPostInput) => Promise<void>
  updatePost: (id: number, input: UpdateFeedPostInput) => Promise<void>
  deletePost: (id: number) => Promise<void>
}

export function useFeed(): UseFeedResult {
  const [posts, setPosts] = useState<FeedPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    feedApi
      .getAll()
      .then(setPosts)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : '피드 데이터를 불러오지 못했습니다.')
      })
      .finally(() => setLoading(false))
  }, [])

  const createPost = useCallback(async (input: CreateFeedPostInput) => {
    const created = await feedApi.create(input)
    setPosts((prev) => [...prev, created])
  }, [])

  const updatePost = useCallback(async (id: number, input: UpdateFeedPostInput) => {
    const updated = await feedApi.update(id, input)
    setPosts((prev) => prev.map((p) => (p.id === id ? updated : p)))
  }, [])

  const deletePost = useCallback(async (id: number) => {
    await feedApi.remove(id)
    setPosts((prev) => prev.filter((p) => p.id !== id))
  }, [])

  return { posts, loading, error, createPost, updatePost, deletePost }
}
