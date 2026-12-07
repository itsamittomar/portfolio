import { flushSync } from 'react-dom'

/**
 * Site designs. The value is written to <html data-theme>, which swaps the colour tokens in index.css.
 * To add a design: add an entry here and a matching html[data-theme='…'] block in index.css.
 * index.html applies the saved choice before first paint, so keep STORAGE_KEY in sync with it.
 */
export const themes = [
  { id: 'light', label: 'Light', browserColor: '#fff6e5' },
  { id: 'dark', label: 'Dark', browserColor: '#111113' },
] as const

export type ThemeId = (typeof themes)[number]['id']

const STORAGE_KEY = 'theme'

export function currentTheme(): ThemeId {
  const id = document.documentElement.dataset.theme
  return themes.some((t) => t.id === id) ? (id as ThemeId) : 'light'
}

function apply(id: ThemeId) {
  const theme = themes.find((t) => t.id === id) ?? themes[0]
  document.documentElement.dataset.theme = theme.id
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.browserColor)
  try {
    localStorage.setItem(STORAGE_KEY, theme.id)
  } catch {
    // Private mode or storage disabled: the switch still works for this visit.
  }
}

/** Switches design, cross-fading where the browser supports view transitions. */
export function setTheme(id: ThemeId, onApplied: () => void) {
  const run = () => {
    apply(id)
    onApplied()
  }
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if ('startViewTransition' in document && !reduceMotion) {
    document.startViewTransition(() => flushSync(run))
  } else {
    run()
  }
}
