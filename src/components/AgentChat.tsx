import { useId, useRef, useState, type FormEvent } from 'react'
import { agent as t } from '../content/he'
import { askAgent } from '../lib/agent'

export default function AgentChat() {
  const [open, setOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [busy, setBusy] = useState(false)
  const panelId = useId()
  const inputId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!question.trim()) return
    setBusy(true)
    setAnswer(t.thinking)
    const reply = await askAgent(question)
    setAnswer(reply)
    setBusy(false)
  }

  return (
    <div className="relative">
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-labelledby={`${panelId}-title`}
          className="absolute bottom-16 start-0 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-line bg-bg p-5 shadow-xl"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 id={`${panelId}-title`} className="text-lg">
              {t.title}
            </h2>
            <button
              type="button"
              aria-label={t.close}
              className="px-2 underline"
              onClick={() => {
                setOpen(false)
                buttonRef.current?.focus()
              }}
            >
              ✕
            </button>
          </div>
          <form onSubmit={onSubmit} className="flex flex-col gap-3">
            <label htmlFor={inputId} className="label text-sm">
              {t.inputLabel}
            </label>
            <input
              id={inputId}
              type="text"
              className="input"
              placeholder={t.placeholder}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <button type="submit" className="btn-primary" disabled={busy}>
              {t.send}
            </button>
          </form>
          <div aria-live="polite" className="mt-3 min-h-[2rem] text-sm leading-6">
            {answer}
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
        className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-accent bg-bg text-sm font-bold text-accent shadow-lg"
      >
        <span aria-hidden="true">AI</span>
      </button>
    </div>
  )
}
