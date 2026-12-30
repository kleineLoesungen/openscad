import { type Fonts, loadFonts, usesText } from '../fonts.ts'
import { renderStl } from '../openscad.ts'
import type { RenderRequest, RenderResponse } from './engine.ts'

let fonts: Promise<Fonts> | undefined

async function fetchFont(name: string): Promise<Uint8Array> {
  const response = await fetch(`fonts/${name}`)
  if (!response.ok) throw new Error(`${name}: ${response.status}`)
  return new Uint8Array(await response.arrayBuffer())
}

/** OpenSCAD blocks while it renders, so it runs here and the page stays responsive. */
addEventListener('message', async ({ data }: MessageEvent<RenderRequest>) => {
  let response: RenderResponse
  try {
    // Only models with text need the fonts, all others start faster without
    if (usesText(data.source)) fonts ??= loadFonts(fetchFont)
    response = { stl: await renderStl(data.source, data.definitions, await fonts) }
  } catch (error) {
    fonts = undefined // tries again after a lost connection
    // Only models with text need the fonts, all others start faster without
    if (usesText(data.source)) fonts ??= loadFonts(fetchFont)
    response = { error: error instanceof Error ? error.message : String(error) }
  }
  postMessage(response)
})
