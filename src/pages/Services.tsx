import { Link } from 'react-router-dom'
import { services } from '../content/he'

export default function Services() {
  return (
    <>
      <section className="section">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-2 text-4xl md:text-5xl">{services.h1}</h1>
          <p className="mb-6 text-2xl font-semibold text-heading">{services.lead}</p>
          <p className="text-lg leading-8 text-muted">{services.intro}</p>
        </div>
      </section>

      <section className="section bg-light">
        <ol className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {services.items.map((s) => (
            <li key={s.n} className="card flex flex-col gap-3">
              <span className="text-sm font-bold text-muted">[{s.n}]</span>
              <h2 className="text-2xl">{s.title}</h2>
              <p className="leading-7">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <div className="mx-auto max-w-4xl space-y-6 text-center">
          <p className="text-xl leading-8">{services.endA}</p>
          <p className="text-sm text-muted">{services.endB}</p>
          <div className="mx-auto max-w-xl rounded-3xl border-2 border-accent p-8">
            <h2 className="mb-6 text-2xl">{services.ctaTitle}</h2>
            <Link to="/contact?topic=refunds" className="btn-primary">
              {services.ctaCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
