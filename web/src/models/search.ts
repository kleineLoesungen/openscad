import type { Model } from '../catalog.ts'

export interface Filter {
  text: string
  tags: string[]
}

/** A model matches if it has every selected tag and contains every search word. */
export function filterModels(models: Model[], filter: Filter): Model[] {
  const words = filter.text.toLowerCase().split(/\s+/).filter(Boolean)
  return models.filter((model) => {
    const text = searchableText(model)
    const hasTags = filter.tags.every((tag) => model.tags.includes(tag))
    return hasTags && words.every((word) => text.includes(word))
  })
}

/** Both languages, so that "Stern" is found on the English page, too. */
const searchableText = ({ id, title, description, tags }: Model): string =>
  [id, title.de, title.en, description.de, description.en, ...tags].join(' ').toLowerCase()

export const collectTags = (models: Model[]): string[] =>
  [...new Set(models.flatMap((model) => model.tags))].sort()
