import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { contact as t, cookieBanner, office } from '../content/he'
import OfficeDetails from '../components/OfficeDetails'
import { submitContact } from '../lib/api'
import { resetCookieChoice, useCookieChoice } from '../lib/consent'
import { isValidEmail, isValidPhone } from '../lib/validation'

type Errors = Partial<Record<'name' | 'phone' | 'email' | 'message', string>>
type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'ok' } | { kind: 'unavailable' } | { kind: 'error' }

// Topic can be preselected with ?topic=refunds (used by the eligibility-check buttons).
const TOPIC_PARAM: Record<string, number> = { refunds: 0, accounting: 1, payroll: 2, vat: 3, other: 4 }

export default function Contact() {
  const [params] = useSearchParams()
  const initialTopic = TOPIC_PARAM[params.get('topic') ?? ''] ?? 0
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState(initialTopic)
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const choice = useCookieChoice()

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const next: Errors = {}
    if (!name.trim()) next.name = t.required
    if (!phone.trim()) next.phone = t.required
    else if (!isValidPhone(phone)) next.phone = t.phoneError
    if (email.trim() && !isValidEmail(email)) next.email = t.emailError
    if (!message.trim()) next.message = t.required
    setErrors(next)
    if (Object.keys(next).length > 0) {
      document.getElementById(`contact-${Object.keys(next)[0]}`)?.focus()
      return
    }

    setStatus({ kind: 'sending' })
    const fd = new FormData()
    fd.append('name', name.trim())
    fd.append('phone', phone.trim())
    fd.append('email', email.trim())
    fd.append('topic', t.topics[topic])
    fd.append('message', message.trim())
    const result = await submitContact(fd)
    if (result.ok) {
      setStatus({ kind: 'ok' })
      setName('')
      setPhone('')
      setEmail('')
      setMessage('')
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
          <p className="mb-6 text-2xl font-semibold text-heading">{t.lead}</p>
          <p className="text-lg leading-8 text-muted">{t.intro}</p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.4fr_1fr]">
          <form onSubmit={onSubmit} noValidate className="card space-y-5" aria-label={t.h1}>
            <div>
              <label htmlFor="contact-name" className="label">
                {t.nameLabel}
              </label>
              <input
                id="contact-name"
                className="input"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
              />
              {errors.name && <p id="contact-name-error" className="error-text">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="contact-phone" className="label">
                {t.phoneLabel}
              </label>
              <input
                id="contact-phone"
                type="tel"
                inputMode="tel"
                className="input"
                autoComplete="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
              />
              {errors.phone && <p id="contact-phone-error" className="error-text">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className="label">
                {t.emailLabel}
              </label>
              <input
                id="contact-email"
                type="email"
                className="input"
                autoComplete="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
              />
              {errors.email && <p id="contact-email-error" className="error-text">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="contact-topic" className="label">
                {t.topicLabel}
              </label>
              <select id="contact-topic" className="input" value={topic} onChange={(e) => setTopic(Number(e.target.value))}>
                {t.topics.map((label, i) => (
                  <option key={label} value={i}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="label">
                {t.messageLabel}
              </label>
              <textarea
                id="contact-message"
                rows={5}
                className="input"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
              />
              {errors.message && <p id="contact-message-error" className="error-text">{errors.message}</p>}
            </div>

            <button type="submit" className="btn-primary w-full" disabled={status.kind === 'sending'}>
              {status.kind === 'sending' ? t.sending : t.submit}
            </button>
            <p className="text-sm text-muted">{t.privacy}</p>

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

          <div className="space-y-6">
            <OfficeDetails title={t.officeTitle} />

            {/* Map: iframe is rendered only after cookie consent. */}
            {choice === 'accepted' ? (
              <iframe
                title={t.mapTitle}
                src={`https://www.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full rounded-2xl border border-line"
              />
            ) : (
              <div className="card space-y-3">
                <p className="leading-7">{cookieBanner.mapBlocked}</p>
                <button type="button" className="btn-outline px-4 py-2 text-sm" onClick={() => resetCookieChoice()}>
                  {cookieBanner.mapEnable}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
