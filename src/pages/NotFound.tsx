import { Link } from 'react-router-dom'
import { common } from '../content/he'

export default function NotFound() {
  return (
    <section className="section text-center">
      <h1 className="mb-4 text-4xl md:text-5xl">{common.notFoundHeading}</h1>
      <p className="mb-8 text-lg text-muted">{common.notFoundBody}</p>
      <Link to="/" className="btn-primary">
        {common.notFoundHome}
      </Link>
    </section>
  )
}
