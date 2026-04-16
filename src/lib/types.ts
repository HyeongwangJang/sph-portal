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

/** Shape returned by the backend API */
export interface Link {
  id: number
  title: string
  description: string
  url: string
  /** One of the known types; unknown values fall back to "other" */
  type: LinkType
  /** Free-form category label; drives the category pills dynamically */
  category: string
  createdAt: string
  updatedAt: string
}

export interface CreateLinkInput {
  title: string
  description?: string
  url: string
  type?: string
  category: string
}

export interface UpdateLinkInput extends Partial<CreateLinkInput> {}
