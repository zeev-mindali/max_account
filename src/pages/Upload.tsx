import { useState, type FormEvent } from 'react'
import { office, upload as t } from '../content/he'
import { submitDocument } from '../lib/api'
import { MAX_FILE_BYTES, fileExtension, isValidEmail, isValidPhone } from '../lib/validation'

type Errors = Partial<Record<'name' | 'phone' | 'email' | 'file', string>>
type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'ok' } | { kind: 'unavailable' } | { kind: 'error' }

function typeFor(value: string) {
  return t.types.find((x) => x.value === value) ?? t.types[0]
}

export default function Upload() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [docType, setDocType] = useState(t.types[0].value)
  const [file, setFile] = useState<File | null>(null)
  const [fileKey, setFileKey] = useState(0)
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  const selected = typeFor(docType)
  const acceptAttr = selected.formats.map((f) => `.${f.toLowerCase()}`).join(',')

  function validateFile(f: File | null): string | undefined {
    if (!f) return t.fileRequired
    if (!selected.formats.includes(fileExtension(f.name).toUpperCase())) {
      return `${t.fileTypeError}${selected.formats.join(', ')}.`
    }
    if (f.size > MAX_FILE_BYTES) return t.fileSizeError
    return undefined
  }

  function validateAll(): Errors {
    const next: Errors = {}
    if (!name.trim()) next.name = t.required
    if (!phone.trim()) next.phone = t.required
    else if (!isValidPhone(phone)) next.phone = t.phoneError
    if (email.trim() && !isValidEmail(email)) next.email = t.emailError
    const fileErr = validateFile(file)
    if (fileErr) next.file = fileErr
    return next
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const next = validateAll()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const firstId = Object.keys(next)[0]
      document.getElementById(`upload-${firstId}`)?.focus()
      return
    }
    setStatus({ kind: 'sending' })
    const fd = new FormData()
    fd.append('name', name.trim())
    fd.append('phone', phone.trim())
    fd.append('email', email.trim())
    fd.append('documentType', docType)
    fd.append('notes', notes.trim())
    if (file) fd.append('file', file)

    const result = await submitDocument(fd)
    if (result.ok) {
      setStatus({ kind: 'ok' })
      setName('')
      setPhone('')
      setEmail('')
      setNotes('')
      setFile(null)
      setFileKey((k) => k + 1)
    } else if (result.reason === 'unavailable') {
      setStatus({ kind: 'unavailable' })
    } else {
      setStatus({ kind: 'error' })
    }
  }

  return (
    <>
      <section className="section">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-2 text-4xl md:text-5xl">{t.h1}</h1>
          <p className="text-xl text-muted">{t.lead}</p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <form onSubmit={onSubmit} noValidate className="card space-y-5" aria-label={t.h1}>
            <div>
              <label htmlFor="upload-name" className="label">
                {t.nameLabel}
              </label>
              <input
                id="upload-name"
                className="input"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'upload-name-error' : undefined}
                required
              />
              {errors.name && <p id="upload-name-error" className="error-text">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="upload-phone" className="label">
                {t.phoneLabel}
              </label>
              <input
                id="upload-phone"
                type="tel"
                inputMode="tel"
                className="input"
                autoComplete="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? 'upload-phone-error' : 'upload-phone-hint'}
                required
              />
              <p id="upload-phone-hint" className="mt-1 text-sm text-muted">
                9–10 ספרות, מתחיל ב-0 או ב-+972
              </p>
              {errors.phone && <p id="upload-phone-error" className="error-text">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="upload-email" className="label">
                {t.emailLabel}
              </label>
              <input
                id="upload-email"
                type="email"
                className="input"
                autoComplete="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'upload-email-error' : undefined}
              />
              {errors.email && <p id="upload-email-error" className="error-text">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="upload-type" className="label">
                {t.typeLabel}
              </label>
              <select
                id="upload-type"
                className="input"
                value={docType}
                onChange={(e) => {
                  setDocType(e.target.value)
                  setFile(null)
                  setFileKey((k) => k + 1)
                  setErrors((prev) => ({ ...prev, file: undefined }))
                }}
              >
                {t.types.map((x) => (
                  <option key={x.value} value={x.value}>
                    {x.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="upload-file" className="label">
                {t.fileLabel}
              </label>
              <input
                key={fileKey}
                id="upload-file"
                type="file"
                accept={acceptAttr}
                className="block w-full text-sm"
                aria-describedby={`upload-file-rules${errors.file ? ' upload-file-error' : ''}`}
                aria-invalid={!!errors.file}
                onChange={(e) => {
                  const f = e.target.files?.[0] ?? null
                  setFile(f)
                  setErrors((prev) => ({ ...prev, file: f ? validateFile(f) : undefined }))
                }}
              />
              <p id="upload-file-rules" className="mt-1 text-sm text-muted">
                {t.rulesLabel} {selected.formats.join(', ')} · {t.maxSize}
              </p>
              {errors.file && (
                <p id="upload-file-error" className="error-text">
                  {errors.file}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="upload-notes" className="label">
                {t.notesLabel}
              </label>
              <textarea id="upload-notes" rows={4} className="input" value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>

            <button type="submit" className="btn-primary w-full" disabled={status.kind === 'sending'}>
              {status.kind === 'sending' ? t.sending : t.submit}
            </button>

            <div aria-live="polite" className="text-sm font-semibold">
              {status.kind === 'ok' && <p>{t.successMsg}</p>}
              {status.kind === 'unavailable' && (
                <p>
                  {t.unavailable}{' '}
                  <a href={office.phoneHref} className="underline">
                    {office.phoneDisplay}
                  </a>
                </p>
              )}
              {status.kind === 'error' && <p className="text-red-700">{t.errorMsg}</p>}
            </div>
          </form>

          <div className="space-y-8">
            <div>
              <h2 className="mb-4 text-2xl">{t.tableTitle}</h2>
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-line text-start">
                    <th scope="col" className="py-2 pe-4 text-start">
                      {t.tableType}
                    </th>
                    <th scope="col" className="py-2 text-start">
                      {t.tableFormats}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {t.types.map((x) => (
                    <tr key={x.value} className="border-b border-line align-top">
                      <th scope="row" className="py-3 pe-4 text-start font-semibold">
                        {x.label}
                      </th>
                      <td className="py-3">{x.formats.join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card space-y-3 leading-7">
              <p>{t.privacy}</p>
              <h2 className="text-xl">{t.afterTitle}</h2>
              <p>{t.afterText}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
