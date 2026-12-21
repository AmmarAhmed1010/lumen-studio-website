import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

export const cookieName = 'lumen_session'
const sessionSeconds = 60 * 60 * 24

function signature(payload, secret) {
  return createHmac('sha256', secret).update(payload).digest('base64url')
}

export function createSession(secret) {
  const payload = Buffer.from(JSON.stringify({
    exp: Math.floor(Date.now() / 1000) + sessionSeconds,
    nonce: randomBytes(12).toString('base64url'),
  })).toString('base64url')
  return `${payload}.${signature(payload, secret)}`
}

export function validSession(token, secret) {
  if (!token || !secret) return false
  const [payload, suppliedSignature, extra] = token.split('.')
  if (!payload || !suppliedSignature || extra) return false
  const expected = Buffer.from(signature(payload, secret))
  const supplied = Buffer.from(suppliedSignature)
  if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) return false
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
    return Number.isSafeInteger(data.exp) && data.exp > Math.floor(Date.now() / 1000)
  } catch {
    return false
  }
}

export function sessionCookie(token, secure = true) {
  return `${cookieName}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${sessionSeconds}${secure ? '; Secure' : ''}`
}

export function clearSessionCookie(secure = true) {
  return `${cookieName}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure ? '; Secure' : ''}`
}

export function secureRequest(request) {
  return request.headers['x-forwarded-proto'] === 'https' || request.headers.host?.endsWith('.vercel.app')
}

export function equalSecret(actual, expected) {
  const actualHash = createHmac('sha256', 'lumen-credential-check').update(String(actual)).digest()
  const expectedHash = createHmac('sha256', 'lumen-credential-check').update(String(expected)).digest()
  return timingSafeEqual(actualHash, expectedHash)
}
