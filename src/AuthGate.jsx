import { loadInitialSession } from './session-on-load'
import React, { useEffect, useState } from 'react'
import './auth-gate.css'

export default function AuthGate({ brand, children }) {
  const [state, setState] = useState('loading')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [checkVersion, setCheckVersion] = useState(0)
  useEffect(() => {
    let active = true
    loadInitialSession()
      .then(async response => {
        if (!response.ok) throw new Error('Session check failed')
        const data = await response.json()
        if (active) setState(data.signedIn ? 'signedIn' : 'signedOut')
      })
      .catch(() => { if (active) setState('unavailable') })
    return () => { active = false }
  }, [checkVersion])
  async function submit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setBusy(true); setError('')
    try {
      const response = await fetch('/api/session', {
        method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.get('email'), password: form.get('password') }),
      })
      const data = await response.json()
      if (!response.ok) setError(data.error || 'Sign-in failed.')
      else setState('signedIn')
    } catch { setError('Sign-in unavailable. Please try again.') }
    finally { setBusy(false) }
  }
  async function logout() {
    setBusy(true)
    try {
      const response = await fetch('/api/session', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'logout' }) })
      if (!response.ok) throw new Error()
      setState('signedOut'); setError('')
    } catch { window.alert('Sign-out failed. Please try again.') }
    finally { setBusy(false) }
  }
  if (state === 'loading') return <div className="auth-screen" role="status">Loading…</div>
  if (state === 'unavailable') return <main className="auth-screen">
    <div className="auth-form">
      <p role="alert">Unable to check your session. Please try again.</p>
      <button onClick={() => { setState('loading'); setCheckVersion(value => value + 1) }}>Retry</button>
    </div>
  </main>
  if (state === 'signedIn') return children({ onSignOut: logout, busy })
  return <main className="auth-screen">
    <form className="auth-form" onSubmit={submit}>
      <p className="auth-brand">{brand}</p>
      <h1>Sign in</h1>
      <p>Enter your account details to continue.</p>
      <label htmlFor="auth-email">Email</label>
      <input id="auth-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required />
      <label htmlFor="auth-password">Password</label>
      <input id="auth-password" name="password" type="password" autoComplete="current-password" required />
      {error && <p role="alert" className="auth-error">{error}</p>}
      <button type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
    </form>
  </main>
}
