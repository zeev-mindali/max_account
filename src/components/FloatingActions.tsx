import AccessibilityMenu from './AccessibilityMenu'
import AgentChat from './AgentChat'
import { common, office } from '../content/he'

// Bottom floating buttons: accessibility, WhatsApp, AI agent, Waze.
// Uses logical positioning (start/end) so it works in RTL.
export default function FloatingActions() {
  return (
    <div className="fixed bottom-4 start-4 z-40 flex flex-col items-start gap-3 md:bottom-6 md:start-6">
      <AccessibilityMenu />
      <AgentChat />
      <a
        href={office.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={common.whatsappTalk}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-sm font-bold text-black shadow-lg"
      >
        <span aria-hidden="true">WA</span>
      </a>
      <a
        href={office.wazeHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={common.wazeButton}
        className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-accent bg-bg text-sm font-bold text-accent shadow-lg"
      >
        <span aria-hidden="true">Waze</span>
      </a>
    </div>
  )
}
