import { renderStl } from '../openscad.ts'
import type { RenderRequest, RenderResponse } from './engine.ts'

/** OpenSCAD blocks while it renders, so it runs here and the page stays responsive. */
addEventListener('message', async ({ data }: MessageEvent<RenderRequest>) => {
  let response: RenderResponse
  try {
    response = { stl: await renderStl(data.source, data.definitions) }
  } catch (error) {
    response = { error: error instanceof Error ? error.message : String(error) }
  }
  postMessage(response)
})
