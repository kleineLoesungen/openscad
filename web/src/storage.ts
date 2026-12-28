/** Settings are a convenience: without storage (private mode) the page still works. */

export function readSetting(name: string): string | null {
  try {
    return localStorage.getItem(name)
  } catch {
    return null
  }
}

/** Removes the setting if the value is null. */
export function saveSetting(name: string, value: string | null): void {
  try {
    if (value === null) localStorage.removeItem(name)
    else localStorage.setItem(name, value)
  } catch {
    // Not saved; the choice then lasts until the page is closed.
  }
}
