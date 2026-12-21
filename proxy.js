import { next } from '@vercel/functions'
import { hasValidSession } from './server/auth.mjs'

export default function proxy(request) {
  const url = new URL(request.url)
  const path = url.pathname
  if (path === '/login.html' || path === '/favicon.svg' || path === '/images/lumen-hero.webp' || path === '/api/session') return next()
  const secret = process.env.SITE_SESSION_SECRET
  if (!secret || secret.length < 32) return new Response('Sign-in is unavailable', { status: 503, headers: { 'Cache-Control': 'no-store' } })
  if (hasValidSession(request.headers.get('cookie'), secret)) return next()
  if (path.startsWith('/api/')) return new Response('Unauthorized', { status: 401 })
  const login = new URL('/login.html', request.url)
  if (path !== '/') login.searchParams.set('next', path + url.search)
  return Response.redirect(login, 302)
}
