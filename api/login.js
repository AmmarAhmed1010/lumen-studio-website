import { cookieName, createSession, equalSecret, secureRequest, sessionCookie } from '../auth/session.js'

export default function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store')
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method not allowed' })

  const password = process.env.LUMEN_AUTH_PASSWORD
  const secret = process.env.LUMEN_AUTH_SECRET
  if (!password || !secret) return response.status(503).json({ error: 'Sign-in is unavailable' })

  const origin = request.headers.origin
  if (origin && new URL(origin).host !== request.headers.host) return response.status(403).json({ error: 'Request rejected' })

  const body = request.body && typeof request.body === 'object' ? request.body : {}
  const emailValid = typeof body.email === 'string' && body.email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())
  const passwordValid = typeof body.password === 'string' && equalSecret(body.password, password)
  if (!emailValid || !passwordValid) return response.status(401).json({ error: 'Email or password is incorrect' })

  const token = createSession(secret)
  response.setHeader('Set-Cookie', sessionCookie(token, secureRequest(request)))
  return response.status(200).json({ ok: true })
}
