import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
// Fonts are self-hosted through npm packages, so no request goes to Google before consent.
import '@fontsource/assistant/400.css'
import '@fontsource/assistant/600.css'
import '@fontsource/assistant/700.css'
import '@fontsource/frank-ruhl-libre/500.css'
import './index.css'
import App from './App'
import { applyA11y, loadA11y } from './lib/a11y'

// Apply saved accessibility preferences before the first render to avoid a flash of default styles.
applyA11y(loadA11y())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
