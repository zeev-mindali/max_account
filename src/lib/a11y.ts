// Accessibility preferences. Applied only as classes and CSS variables on <html>.
// Never apply a CSS filter to <html>: it breaks position: fixed on the floating buttons.

const KEY = 'a11y-preferences-v1'

export type TextSize = 'normal' | 'large' | 'xlarge'

export interface A11yPreferences {
  textSize: TextSize
  contrast: boolean
  links: boolean
  readableFont: boolean
  stopMotion: boolean
}

export const defaultA11y: A11yPreferences = {
  textSize: 'normal',
  contrast: false,
  links: false,
  readableFont: false,
  stopMotion: false,
}

export function loadA11y(): A11yPreferences {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return defaultA11y
    const parsed = JSON.parse(raw) as Partial<A11yPreferences>
    return { ...defaultA11y, ...parsed }
  } catch {
    return defaultA11y
  }
}

export function saveA11y(prefs: A11yPreferences): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(prefs))
  } catch {
    // ignore
  }
}

export function applyA11y(prefs: A11yPreferences): void {
  const cl = document.documentElement.classList
  cl.toggle('a11y-text-large', prefs.textSize === 'large')
  cl.toggle('a11y-text-xlarge', prefs.textSize === 'xlarge')
  cl.toggle('a11y-contrast', prefs.contrast)
  cl.toggle('a11y-links', prefs.links)
  cl.toggle('a11y-readable', prefs.readableFont)
  cl.toggle('a11y-no-motion', prefs.stopMotion)
}
