import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(<App />)

// Installation hors ligne : uniquement quand le site est hébergé
if (import.meta.env.PROD && location.protocol === 'https:' && 'serviceWorker' in navigator) {
  const link = document.createElement('link')
  link.rel = 'manifest'; link.href = './manifest.webmanifest'
  document.head.appendChild(link)
  navigator.serviceWorker.register('./sw.js').catch(() => {})
}
