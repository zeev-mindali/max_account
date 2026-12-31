import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { nav, office } from '../content/he'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="leading-tight">
          <span className="block font-display text-xl font-medium text-heading">{office.name}</span>
          <span className="block text-xs text-muted">{office.tagline}</span>
        </Link>

        <nav aria-label="ניווט ראשי" className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `font-semibold hover:underline ${isActive ? 'text-heading underline' : 'text-ink'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a href={office.phoneHref} className="btn-outline px-4 py-2 text-sm">
            {office.phoneDisplay}
          </a>
        </nav>

        <button
          type="button"
          className="btn-outline px-4 py-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'סגירת תפריט' : 'תפריט'}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="ניווט ראשי במובייל" className="border-t border-line bg-bg px-5 pb-5 md:hidden">
          <ul className="flex flex-col gap-3 pt-3">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} onClick={() => setOpen(false)} className="block py-2 font-semibold">
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <a href={office.phoneHref} className="btn-primary w-full">
                {office.phoneDisplay}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
