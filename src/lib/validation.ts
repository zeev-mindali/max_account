// Phone: 9–10 digits, starts with 0 or +972. Dashes and spaces are allowed.
export function isValidPhone(value: string): boolean {
  const compact = value.replace(/[\s-]/g, '')
  return /^(0\d{8,9}|\+972\d{8,9})$/.test(compact)
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export const MAX_FILE_BYTES = 10 * 1024 * 1024

export function fileExtension(name: string): string {
  const dot = name.lastIndexOf('.')
  return dot === -1 ? '' : name.slice(dot + 1).toLowerCase()
}
