import { Link } from 'react-router-dom'
import { cookieBanner } from '../content/he'
import { setCookieChoice, useCookieChoice } from '../lib/consent'

// Shown until the visitor makes a choice. No third-party script loads before "accepted".
export default function CookieBanner() {
  const choice = useCookieChoice()
  if (choice !== null) return null

  return (
    <section
      aria-label={cookieBanner.region}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg p-4 shadow-lg md:p-5"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm leading-7">
          {cookieBanner.text}{' '}
          <Link to="/cookies" className="font-semibold underline underline-offset-4">
            {cookieBanner.statementLink}
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button type="button" className="btn-primary flex-1 px-5 py-2" onClick={() => setCookieChoice('accepted')}>
            {cookieBanner.accept}
          </button>
          <button type="button" className="btn-outline flex-1 px-5 py-2" onClick={() => setCookieChoice('rejected')}>
            {cookieBanner.reject}
          </button>
        </div>
      </div>
    </section>
  )
}
