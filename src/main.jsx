import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

try {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
} catch (err) {
  try {
    // render a visible error message for debugging
    const root = document.getElementById('root')
    if (root) {
      root.innerHTML = '<div style="padding:20px;color:#b91c1c;background:#fff3f2;border:1px solid #fecaca">Error mounting React app: ' + (err && err.message ? err.message : 'unknown') + '</div>'
    }
  } catch (e) {
    // swallow
  }
  console.error('Error mounting React app', err)
}
