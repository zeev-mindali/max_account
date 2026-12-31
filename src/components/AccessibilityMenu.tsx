import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { a11y as t } from '../content/he'
import { applyA11y, defaultA11y, loadA11y, saveA11y, type A11yPreferences, type TextSize } from '../lib/a11y'

const sizeOptions: { value: TextSize; label: string }[] = [
  { value: 'normal', label: t.textNormal },
  { value: 'large', label: t.textLarge },
  { value: 'xlarge', label: t.textXLarge },
]

export default function AccessibilityMenu() {
  const [open, setOpen] = useState(false)
  const [prefs, setPrefs] = useState<A11yPreferences>(() => loadA11y())
  const panelId = useId()
  const titleId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    applyA11y(prefs)
    saveA11y(prefs)
  }, [prefs])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const update = (patch: Partial<A11yPreferences>) => setPrefs((p) => ({ ...p, ...patch }))
  const toggleBtn = (active: boolean) => `btn-outline w-full justify-between px-4 py-2 text-sm ${active ? 'bg-accent text-accent-ink' : ''}`

  return (
    <div className="relative">
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          className="absolute bottom-16 start-0 z-50 w-72 max-h-[70vh] overflow-y-auto rounded-2xl border border-line bg-bg p-5 shadow-xl"
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 id={titleId} className="text-xl">
              {t.title}
            </h2>
            <button
              type="button"
              className="rounded-lg px-2 py-1 text-sm underline"
              aria-label={t.close}
              onClick={() => {
                setOpen(false)
                buttonRef.current?.focus()
              }}
            >
              ✕
            </button>
          </div>

          <fieldset className="mb-4">
            <legend className="mb-2 font-semibold">{t.textSize}</legend>
            <div className="flex gap-2">
              {sizeOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={prefs.textSize === opt.value}
                  className={`btn-outline flex-1 px-2 py-2 text-sm ${prefs.textSize === opt.value ? 'bg-accent text-accent-ink' : ''}`}
                  onClick={() => update({ textSize: opt.value })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col gap-2">
            <ToggleRow label={t.contrast} active={prefs.contrast} onText={t.on} offText={t.off} className={toggleBtn(prefs.contrast)} onToggle={() => update({ contrast: !prefs.contrast })} />
            <ToggleRow label={t.links} active={prefs.links} onText={t.on} offText={t.off} className={toggleBtn(prefs.links)} onToggle={() => update({ links: !prefs.links })} />
            <ToggleRow label={t.readableFont} active={prefs.readableFont} onText={t.on} offText={t.off} className={toggleBtn(prefs.readableFont)} onToggle={() => update({ readableFont: !prefs.readableFont })} />
            <ToggleRow label={t.stopMotion} active={prefs.stopMotion} onText={t.on} offText={t.off} className={toggleBtn(prefs.stopMotion)} onToggle={() => update({ stopMotion: !prefs.stopMotion })} />
          </div>

          <div className="mt-4 flex flex-col gap-3">
            <button type="button" className="btn-outline w-full px-4 py-2 text-sm" onClick={() => setPrefs(defaultA11y)}>
              {t.reset}
            </button>
            <Link to="/accessibility" className="text-center text-sm font-semibold underline underline-offset-4" onClick={() => setOpen(false)}>
              {t.statementLink}
            </Link>
          </div>
        </div>
      )}

      <button
        ref={buttonRef}
        type="button"
        aria-label={t.openButton}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-accent bg-accent text-lg font-bold text-accent-ink shadow-lg"
      >
        <span aria-hidden="true">♿</span>
      </button>
    </div>
  )
}

function ToggleRow({
  label,
  active,
  onText,
  offText,
  className,
  onToggle,
}: {
  label: string
  active: boolean
  onText: string
  offText: string
  className: string
  onToggle: () => void
}) {
  return (
    <button type="button" aria-pressed={active} className={className} onClick={onToggle}>
      <span>{label}</span>
      <span aria-hidden="true">{active ? onText : offText}</span>
    </button>
  )
}
