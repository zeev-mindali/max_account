import { Link } from 'react-router-dom'
import { about } from '../content/he'
import OfficeDetails from '../components/OfficeDetails'

export default function About() {
  return (
    <>
      <section className="section">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-2 text-4xl md:text-5xl">{about.h1}</h1>
          <p className="mb-6 text-2xl font-semibold text-heading">{about.lead}</p>
          <p className="text-lg leading-8 text-muted">{about.intro}</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div className="space-y-4 leading-8">
            <h2 className="text-3xl">{about.whoTitle}</h2>
            <p>{about.whoP1}</p>
            <p>{about.whoP2}</p>
          </div>
          <div className="space-y-8">
            <div>
              <h2 className="mb-3 text-2xl">{about.forWhoTitle}</h2>
              <ul className="list-disc space-y-2 ps-5 leading-7">
                {about.forWho.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-2xl">{about.howTitle}</h2>
              <p className="leading-8">{about.howText}</p>
            </div>
            <div>
              <h2 className="mb-3 text-2xl">{about.onlineTitle}</h2>
              <p className="leading-8">{about.onlineText}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <div className="card">
            <h2 className="mb-3 text-2xl">{about.notHereTitle}</h2>
            <p className="leading-7">{about.notHereText}</p>
          </div>
          <OfficeDetails title={about.officeTitle} />
        </div>
        <div className="mx-auto mt-8 max-w-6xl rounded-3xl bg-dark p-8 text-dark-ink md:p-10">
          <h2 className="mb-4 text-2xl text-dark-ink">{about.ctaTitle}</h2>
          <Link to="/contact?topic=refunds" className="btn-primary bg-dark-ink text-dark">
            {about.ctaCta}
          </Link>
        </div>
      </section>
    </>
  )
}
