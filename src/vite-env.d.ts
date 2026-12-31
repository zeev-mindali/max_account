/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AGENT_ENDPOINT?: string
  readonly VITE_UPLOAD_ENDPOINT?: string
  readonly VITE_CONTACT_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
