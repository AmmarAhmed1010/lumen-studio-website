import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

async function returnToSignIn() {
  try {
    const response = await fetch('/api/logout', { method: 'POST', credentials: 'same-origin' })
    if (!response.ok) throw new Error('Sign out failed')
    window.location.replace('/login.html')
  } catch {
    document.getElementById('root').textContent = 'Unable to sign out. Please refresh to try again.'
  }
}

const navigation = performance.getEntriesByType('navigation')[0]
if (import.meta.env.PROD && navigation?.type === 'reload') {
  returnToSignIn()
} else {
  createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
}

window.addEventListener('pageshow', (event) => {
  if (import.meta.env.PROD && event.persisted) {
    document.getElementById('root').style.visibility = 'hidden'
    returnToSignIn()
  }
})
