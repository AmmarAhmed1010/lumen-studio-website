import { next } from '@vercel/functions'
import { createHmac, timingSafeEqual } from 'node:crypto'

function hasValidSession(header, secret) {
  const token = (header || '').split(';').map(part => part.trim()).find(part => part.startsWith('lumen_session='))?.slice('lumen_session='.length)
  const [payload, signature, extra] = (token || '').split('.')
  if (!payload || !signature || extra) return false
  const expected = Buffer.from(createHmac('sha256', secret).update(payload).digest('base64url'))
  const supplied = Buffer.from(signature)
  if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) return false
  try { return JSON.parse(Buffer.from(payload, 'base64url').toString()).exp > Math.floor(Date.now() / 1000) } catch { return false }
}

export default function proxy(request) {
  const url = new URL(request.url)
  const path = url.pathname
  if (path === '/login.html' || path === '/favicon.svg' || path === '/images/lumen-hero.webp' || path === '/api/login' || path === '/api/logout') return next()
  const secret = process.env.LUMEN_AUTH_SECRET
  if (!secret || secret.length < 32) return new Response('Sign-in is unavailable', { status: 503, headers: { 'Cache-Control': 'no-store' } })
  if (hasValidSession(request.headers.get('cookie'), secret)) return next()
  if (path.startsWith('/api/')) return new Response('Unauthorized', { status: 401 })
  const login = new URL('/login.html', request.url)
  if (path !== '/') login.searchParams.set('next', path + url.search)
  return Response.redirect(login, 302)
}
