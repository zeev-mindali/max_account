// Backend hooks. Endpoints come from VITE_* variables (public URLs only, no secrets).
// When an endpoint is not configured, nothing is stored and the caller shows the "coming soon" message.

export type SubmitResult = { ok: true } | { ok: false; reason: 'unavailable' | 'failed' }

async function post(endpoint: string | undefined, body: BodyInit): Promise<SubmitResult> {
  if (!endpoint) return { ok: false, reason: 'unavailable' }
  try {
    const res = await fetch(endpoint, { method: 'POST', body })
    return res.ok ? { ok: true } : { ok: false, reason: 'failed' }
  } catch {
    return { ok: false, reason: 'failed' }
  }
}

export function submitDocument(formData: FormData): Promise<SubmitResult> {
  return post(import.meta.env.VITE_UPLOAD_ENDPOINT, formData)
}

export function submitContact(formData: FormData): Promise<SubmitResult> {
  return post(import.meta.env.VITE_CONTACT_ENDPOINT, formData)
}
