import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import AuthGate from './AuthGate.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(<React.StrictMode><AuthGate brand="Lumen Studio">{({ onSignOut, busy }) => <><App /><button className="auth-logout" disabled={busy} onClick={onSignOut}>Sign out</button></>}</AuthGate></React.StrictMode>)
