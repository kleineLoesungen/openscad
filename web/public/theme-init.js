// Runs before the first paint, so a chosen theme does not flash in the wrong colours.
try {
  const theme = localStorage.getItem('theme')
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme
} catch {
  // No storage: the page follows the system.
}
