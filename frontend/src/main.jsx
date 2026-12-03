import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Register the production app shell as soon as the entry module executes.
// Waiting for window.load can delay registration behind slow third-party assets,
// even after the application UI is already interactive.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {
    // The application remains usable online if service-worker registration fails.
  })
}
