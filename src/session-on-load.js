// A reload starts a new sign-in flow. Share the request across React Strict Mode mounts.
let initialSession

export function loadInitialSession() {
  if (!initialSession) {
    const reloaded = performance.getEntriesByType('navigation')[0]?.type === 'reload'
    initialSession = reloaded
      ? fetch('/api/session', {
          method: 'POST',
          credentials: 'same-origin',
          cache: 'no-store',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'logout' }),
        })
      : fetch('/api/session', { credentials: 'same-origin', cache: 'no-store' })
  }
  return initialSession.then(response => response.clone())
}

window.addEventListener('pageshow', event => {
  if (event.persisted) window.location.reload()
})
