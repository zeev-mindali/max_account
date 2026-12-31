import { Link } from 'react-router-dom'
import { common, nav, office } from '../content/he'

export default function Footer() {
  return (
    <footer className="section-dark">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3 md:px-10">
        <div>
          <p className="font-display text-xl font-medium text-dark-ink">{office.name}</p>
          <p className="mt-1 text-sm opacity-90">{office.tagline}</p>
        </div>

        <nav aria-label={common.footerNav}>
          <ul className="flex flex-col gap-2">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-2 text-sm">
          <p>
            <span className="font-semibold">{common.footerAddressLabel}: </span>
            {office.address}
          </p>
          <p>
            <span className="font-semibold">{common.footerHoursLabel}: </span>
            {office.hours}
            <br />
            {office.hoursNote}
          </p>
          <p>
            <span className="font-semibold">{common.footerPhoneLabel}: </span>
            <a href={office.phoneHref} className="underline-offset-4 hover:underline">
              {office.phoneDisplay}
            </a>
          </p>
          <p className="pt-2">
            <span className="font-semibold">{common.footerLegal}: </span>
            <Link to="/accessibility" className="underline-offset-4 hover:underline">
              {common.accessibilityStatement}
            </Link>
            {' · '}
            <Link to="/cookies" className="underline-offset-4 hover:underline">
              {common.cookieStatement}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
