export type LinkType =
  | 'webpage'
  | 'drive'
  | 'notion'
  | 'github'
  | 'slack'
  | 'figma'
  | 'youtube'
  | 'docs'
  | 'monday'
  | 'other'

export interface Link {
  id: number
  title: string
  description: string
  url: string
  /** One of the known types; unknown values fall back to "other" */
  type: LinkType
  /** Free-form category label; drives the category pills dynamically */
  category: string
}

export interface CreateLinkInput {
  title: string
  description?: string
  url: string
  type?: string
  category: string
}

export type UpdateLinkInput = Partial<CreateLinkInput>

export interface FeedPost {
  id: number
  author: string
  content: string
  /** Optional URL attached to the post */
  url?: string
  /** ISO 8601 timestamp */
  createdAt: string
}

export interface CreateFeedPostInput {
  author: string
  content: string
  url?: string
}

export type UpdateFeedPostInput = Partial<CreateFeedPostInput>
