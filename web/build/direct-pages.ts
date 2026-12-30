import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { Catalog } from '../src/catalog.ts'
import { directLink, type Section, WEBSITE } from '../src/links.ts'

interface DirectPage {
  section: Section
  id: string
  title: string
  description: string
  image?: string
}

/**
 * Creates a page per model, template and cheatsheet entry, for example models/star/index.html.
 * It is the normal website, but starts with this entry and has its own title and image, which
 * other platforms and messengers show as preview. The preview is English for all readers.
 */
export async function createDirectPages(catalog: Catalog, siteFolder: string): Promise<void> {
  const html = await readFile(join(siteFolder, 'index.html'), 'utf8')
  const pages: DirectPage[] = [
    ...catalog.models.map(({ id, status, title, description }) => ({
      section: 'models' as const,
      id,
      title: status === 'draft' ? `${title.en} (draft)` : title.en,
      description: description.en,
      image: `images/${id}.png`,
    })),
    ...catalog.templates.map(({ id, description, hasImage }) => ({
      section: 'templates' as const,
      id,
      title: id,
      description: description.en,
      ...(hasImage && { image: `images/template-${id}.png` }),
    })),
    ...catalog.cheatsheet.map(({ id, title, description, image }) => ({
      section: 'cheatsheet' as const,
      id,
      title: title.en,
      description: description.en.replaceAll('`', ''),
      ...(image && { image }),
    })),
  ]
  for (const page of pages) {
    const folder = join(siteFolder, page.section, page.id)
    await mkdir(folder, { recursive: true })
    await writeFile(join(folder, 'index.html'), createPage(html, page))
  }
}

/** Replaces the block between the marks in public/index.html. */
export function createPage(html: string, page: DirectPage): string {
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const head = [
    '<base href="../../">', // all other addresses are relative to the start page
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta name="route" content="${page.section}/${page.id}">`,
    `<link rel="canonical" href="${directLink(page.section, page.id)}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${directLink(page.section, page.id)}">`,
    ...(page.image ? [`<meta property="og:image" content="${WEBSITE}${page.image}">`] : []),
  ]
  const marks = /<!-- page start -->[\s\S]*<!-- page end -->/
  if (!marks.test(html)) throw new Error('index.html: the marks "page start/end" are missing')
  return html.replace(marks, () => head.join('\n    '))
}

const escapeHtml = (text: string): string =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
