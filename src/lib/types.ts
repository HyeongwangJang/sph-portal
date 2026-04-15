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

/** Shape stored in public/links.json — no id required from the editor */
export interface LinkEntry {
  title: string
  description: string
  url: string
  /** One of the known types; unknown values fall back to "other" */
  type: string
  /** Free-form category label; drives the category pills dynamically */
  category: string
}

export interface LinksData {
  links: LinkEntry[]
}

/** Internal runtime shape with a stable auto-generated key */
export interface Link extends LinkEntry {
  id: string
  type: LinkType
}
