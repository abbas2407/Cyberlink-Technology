import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/plus-jakarta-sans/wght.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import './styles/index.css'
import './styles/liquid.css'
import App from './App'

// Single page site: any other URL goes back to the site's own base ("/hardware/" in production).
const base = import.meta.env.BASE_URL
if (window.location.pathname.replace(/\/$/, '') !== base.replace(/\/$/, '')) window.history.replaceState(null, '', base)

flushSync(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
