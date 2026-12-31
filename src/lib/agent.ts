import { agent } from '../content/he'

// Ready-made answers for four topics only: hours, services, phone and address.
// The default answer is used for anything else.
const RULES: { keywords: string[]; answer: string }[] = [
  { keywords: ['שעות', 'פתוח', 'מתי'], answer: agent.hours },
  { keywords: ['שירות', 'מה אתם עושים', 'מה המשרד'], answer: agent.services },
  { keywords: ['טלפון', 'להתקשר', 'מספר'], answer: agent.phone },
  { keywords: ['כתובת', 'איפה', 'מיקום'], answer: agent.address },
]

export function askAgent(question: string): Promise<string> {
  const q = question.trim()
  const match = RULES.find((rule) => rule.keywords.some((k) => q.includes(k)))
  // TODO: when VITE_AGENT_ENDPOINT is configured, send `question` there instead of using the canned answers.
  return Promise.resolve(match ? match.answer : agent.fallback)
}
