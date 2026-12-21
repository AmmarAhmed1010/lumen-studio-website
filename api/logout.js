import { clearSessionCookie, secureRequest } from '../auth/session.js'

export default function handler(request, response) {
  if (request.method !== 'POST') return response.status(405).end()
  response.setHeader('Cache-Control', 'no-store')
  response.setHeader('Set-Cookie', clearSessionCookie(secureRequest(request)))
  response.writeHead(303, { Location: '/login.html' })
  response.end()
}
