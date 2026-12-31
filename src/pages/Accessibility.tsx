import { accessibilityPage as t } from '../content/he'

export default function Accessibility() {
  return (
    <section className="section">
      <div className="mx-auto max-w-3xl space-y-8 leading-8">
        <h1 className="text-4xl md:text-5xl">{t.h1}</h1>
        <p className="text-lg text-muted">{t.lead}</p>

        <div>
          <h2 className="mb-2 text-2xl">{t.commitmentTitle}</h2>
          <p>{t.commitment}</p>
        </div>

        <div>
          <h2 className="mb-2 text-2xl">{t.toolsTitle}</h2>
          <p>{t.tools}</p>
        </div>

        <div>
          <h2 className="mb-2 text-2xl">{t.disclaimerTitle}</h2>
          <p>{t.disclaimer}</p>
        </div>

        <p>{t.testedText}</p>

        <div className="card">
          <h2 className="mb-2 text-2xl">{t.contactTitle}</h2>
          <p>{t.contactText}</p>
        </div>

        <p className="text-sm text-muted">{t.updated}</p>
      </div>
    </section>
  )
}
