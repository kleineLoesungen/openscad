export interface RenderRequest {
  source: string
  definitions: string[]
}

export type RenderResponse = { stl: Uint8Array } | { error: string }

export type RenderResult = RenderResponse | { timeout: true }

const TIMEOUT_MS = 120_000

/**
 * Renders in a worker, one request at a time.
 * While a slider moves, only the latest waiting request is kept.
 */
export class RenderEngine {
  #worker: Worker | undefined
  #waiting: RenderRequest | undefined
  #timer: ReturnType<typeof setTimeout> | undefined
  #onResult: (result: RenderResult) => void

  constructor(onResult: (result: RenderResult) => void) {
    this.#onResult = onResult
  }

  /** Results of requests that were replaced by a newer one are not reported. */
  render(request: RenderRequest): void {
    const isBusy = this.#timer !== undefined
    if (isBusy) this.#waiting = request
    else this.#send(request)
  }

  stop(): void {
    clearTimeout(this.#timer)
    this.#timer = undefined
    this.#waiting = undefined
    this.#worker?.terminate()
    this.#worker = undefined
  }

  #send(request: RenderRequest): void {
    this.#worker ??= this.#startWorker()
    this.#timer = setTimeout(() => {
      this.stop()
      this.#onResult({ timeout: true })
    }, TIMEOUT_MS)
    this.#worker.postMessage(request)
  }

  #startWorker(): Worker {
    const worker = new Worker('engine.worker.js', { type: 'module' })
    worker.addEventListener('message', ({ data }: MessageEvent<RenderResponse>) =>
      this.#finish(data),
    )
    worker.addEventListener('error', ({ message }) => {
      const waiting = this.#waiting
      this.stop()
      this.#waiting = waiting
      this.#finish({ error: message || 'OpenSCAD could not be started' })
    })
    return worker
  }

  #finish(response: RenderResponse): void {
    clearTimeout(this.#timer)
    this.#timer = undefined
    const next = this.#waiting
    this.#waiting = undefined
    if (next) this.#send(next)
    else this.#onResult(response)
  }
}
