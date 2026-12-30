type ShareTarget = Pick<Navigator, 'canShare' | 'share'>

/** Slicer apps recognise the file by its name; the type is only needed by the browser. */
export const createStlFile = (name: string, stl: Uint8Array): File =>
  new File([stl as Uint8Array<ArrayBuffer>], `${name}.stl`, { type: 'model/stl' })

/** Whether the browser says it can hand STL files to other apps. */
export function canShareStl(target: Partial<ShareTarget> = navigator): boolean {
  const example = createStlFile('example', new Uint8Array(1))
  return Boolean(target.share && target.canShare?.({ files: [example] }))
}

/**
 * Opens the share menu of the system. Closing the menu is not an error.
 * @returns false if the browser refuses the file, which some only do at this point
 */
export async function shareFile(file: File, target: ShareTarget = navigator): Promise<boolean> {
  try {
    await target.share({ files: [file] })
    return true
  } catch (error) {
    return error instanceof DOMException && error.name === 'AbortError'
  }
}
