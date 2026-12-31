import { cookiesPage as t } from '../content/he'
import { resetCookieChoice } from '../lib/consent'

export default function Cookies() {
  return (
    <section className="section">
      <div className="mx-auto max-w-3xl space-y-8 leading-8">
        <div>
          <h1 className="mb-2 text-4xl md:text-5xl">{t.h1}</h1>
          <h2 className="text-2xl text-heading">{t.title}</h2>
        </div>
        <p className="text-lg text-muted">{t.lead}</p>

        <div>
          <h2 className="mb-2 text-2xl">{t.whatTitle}</h2>
          <p>{t.whatText}</p>
        </div>

        <div>
          <h2 className="mb-2 text-2xl">{t.usedTitle}</h2>
          <ul className="list-disc space-y-2 ps-6">
            {t.used.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </div>

        <p>{t.noAds}</p>

        <div>
          <h2 className="mb-2 text-2xl">{t.howTitle}</h2>
          <p>{t.howText}</p>
          <button type="button" className="btn-outline mt-4 px-5 py-2" onClick={() => resetCookieChoice()}>
            {t.reopen}
          </button>
        </div>

        <p>{t.contactText}</p>
        <p className="text-sm text-muted">{t.updated}</p>
      </div>
    </section>
  )
}
