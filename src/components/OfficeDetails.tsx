import { common, office } from '../content/he'

// Office contact block reused on several pages.
export default function OfficeDetails({ title }: { title: string }) {
  return (
    <div className="card space-y-3">
      <h2 className="text-2xl">{title}</h2>
      <p>
        <span className="font-semibold">{common.footerPhoneLabel}: </span>
        <a href={office.phoneHref} className="underline underline-offset-4">
          {office.phoneDisplay}
        </a>
      </p>
      <p>
        <span className="font-semibold">{common.footerAddressLabel}: </span>
        {office.address}
      </p>
      <p>
        <span className="font-semibold">{common.footerHoursLabel}: </span>
        {office.hours}
        <br />
        <span className="text-sm text-muted">{office.hoursNote}</span>
      </p>
      <p className="text-sm">{office.meeting}</p>
      <div className="flex flex-wrap gap-3 pt-2">
        <a href={office.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline px-4 py-2 text-sm">
          {common.whatsappTalk}
        </a>
        <a href={office.wazeHref} target="_blank" rel="noopener noreferrer" className="btn-outline px-4 py-2 text-sm">
          {common.wazeButton}
        </a>
      </div>
    </div>
  )
}
