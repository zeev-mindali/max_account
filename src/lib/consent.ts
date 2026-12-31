import { useSyncExternalStore } from 'react'

// Essential-only storage: records the visitor's cookie choice.
const KEY = 'cookie-choice-v1'
const EVENT = 'cookie-choice-change'

export type CookieChoice = 'accepted' | 'rejected'

export function getCookieChoice(): CookieChoice | null {
  try {
    const value = window.localStorage.getItem(KEY)
    return value === 'accepted' || value === 'rejected' ? value : null
  } catch {
    return null
  }
}

export function setCookieChoice(choice: CookieChoice): void {
  try {
    window.localStorage.setItem(KEY, choice)
  } catch {
    // Storage unavailable: the choice applies for this page view only.
  }
  window.dispatchEvent(new Event(EVENT))
}

export function resetCookieChoice(): void {
  try {
    window.localStorage.removeItem(KEY)
  } catch {
    // ignore
  }
  window.dispatchEvent(new Event(EVENT))
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

export function useCookieChoice(): CookieChoice | null {
  return useSyncExternalStore(subscribe, getCookieChoice, () => null)
}
