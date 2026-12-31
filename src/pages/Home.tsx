import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { common, home, office } from '../content/he'

export default function Home() {
  return (
    <>
      {/* Hero. The image is a role="img" block until public/images/hero.jpg is available. */}
      <section className="section grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="mb-4 inline-block rounded-full border border-line px-4 py-1 text-sm font-semibold">{home.heroTag}</p>
          <h1 className="mb-6 text-4xl leading-tight md:text-5xl">{home.heroH1}</h1>
          <p className="mb-8 text-lg leading-8 text-muted">{home.heroP}</p>
          <div className="flex flex-wrap gap-3">
            <a href={office.phoneHref} className="btn-primary">
              {home.heroCta1}
            </a>
            <Link to="/contact" className="btn-outline">
              {home.heroCta2}
            </Link>
          </div>
        </div>
        <div className="space-y-6">
          <div
            role="img"
            aria-label={home.heroImageLabel}
            className="aspect-[4/3] w-full rounded-3xl bg-gradient-to-br from-[#d9cdb8] via-[#b9a88c] to-[#6f5f48]"
          />
          <div className="card">
            <h2 className="mb-2 text-xl">{home.hoursCardTitle}</h2>
            <p className="text-lg font-semibold">{office.hours}</p>
            <p className="text-sm text-muted">{office.hoursNote}</p>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="section bg-light">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-2 text-3xl md:text-4xl">{home.servicesTitle}</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {home.servicesPreview.map((s) => (
              <li key={s.n} className="card">
                <span className="mb-3 block text-sm font-bold text-muted">{s.n}</span>
                <h3 className="text-xl">{s.title}</h3>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-start gap-4">
            <Link to="/services" className="btn-primary">
              {home.servicesCta}
            </Link>
            <p className="text-lg">{home.notSureA}</p>
            <p className="text-sm text-muted">{home.notSureB}</p>
          </div>
        </div>
      </section>

      {/* Eligibility check */}
      <section className="section">
        <div className="mx-auto max-w-4xl rounded-3xl border-2 border-accent p-8 text-center md:p-12">
          <h2 className="mb-3 text-3xl">{home.eligibilityTitle}</h2>
          <p className="mb-6 text-lg text-muted">{home.eligibilityText}</p>
          <Link to="/contact?topic=refunds" className="btn-primary">
            {home.eligibilityCta}
          </Link>
        </div>
      </section>

      {/* Why the office */}
      <section className="section section-dark">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-3xl md:text-4xl">{home.valuesTitle}</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <p className="text-xl leading-8">{home.value1}</p>
            <p className="text-xl leading-8">{home.value2}</p>
          </div>
          <ul className="mt-10 flex flex-wrap gap-3">
            {home.valuePoints.map((p) => (
              <li key={p} className="rounded-full border border-dark-ink px-5 py-2 font-semibold">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-2 text-3xl md:text-4xl">{home.testimonialsTitle}</h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {home.testimonials.map((t) => (
              <li key={t.name} className="card">
                <blockquote className="mb-4 leading-7">"{t.quote}"</blockquote>
                <p className="text-sm font-semibold">
                  {t.name}, <span className="font-normal text-muted">{t.role}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Document upload explainer */}
      <section className="section bg-light">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-3xl md:text-4xl">{home.uploadTitle}</h2>
          <ol className="grid gap-5 md:grid-cols-3">
            {home.uploadSteps.map((s) => (
              <li key={s.n} className="card">
                <span className="mb-3 block text-sm font-bold text-muted">{s.n}</span>
                <p className="leading-7">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted">{home.uploadTypesLabel}</p>
          <Link to="/upload" className="btn-outline mt-6">
            {home.uploadCta}
          </Link>
        </div>
      </section>

      {/* FAQ accordion */}
      <section className="section">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-3xl md:text-4xl">{home.faqTitle}</h2>
          <FaqList />
          <p className="mt-6 text-sm text-muted">{home.faqFallback}</p>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section section-dark text-center">
        <h2 className="mb-8 text-3xl md:text-4xl">{home.finalTitle}</h2>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="btn-primary bg-dark-ink text-dark">
            {home.finalContact}
          </Link>
          <a href={office.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline border-dark-ink text-dark-ink hover:bg-dark-ink hover:text-dark">
            {home.finalWhatsapp}
          </a>
          <a href={office.wazeHref} target="_blank" rel="noopener noreferrer" className="btn-outline border-dark-ink text-dark-ink hover:bg-dark-ink hover:text-dark">
            {home.finalWaze}
          </a>
        </div>
        <p className="mt-6 text-sm opacity-90">
          <Link to="/accessibility" className="underline">
            {common.accessibilityLink}
          </Link>
        </p>
      </section>
    </>
  )
}

function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const baseId = useId()

  return (
    <ul className="divide-y divide-line border-y border-line">
      {home.faq.map((item, i) => {
        const expanded = openIndex === i
        const panelId = `${baseId}-panel-${i}`
        return (
          <li key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpenIndex(expanded ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-4 text-start text-lg font-semibold"
              >
                <span>{item.q}</span>
                <span aria-hidden="true" className="text-2xl">
                  {expanded ? '−' : '+'}
                </span>
              </button>
            </h3>
            {expanded && (
              <div id={panelId} role="region" className="pb-4 leading-7 text-muted">
                {item.a}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
