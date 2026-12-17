// Sends a form to the Google Apps Script web app, which emails it to the company.
// "text/plain" is used on purpose: it avoids a browser pre-check (CORS preflight) that Apps Script does not answer.
import { FORM_ENDPOINT } from '../config'

export async function sendForm(payload) {
  if (!FORM_ENDPOINT || FORM_ENDPOINT.startsWith('PASTE')) {
    console.warn('Forms are not connected yet: set FORM_ENDPOINT in src/config.js')
    return { ok: false, error: 'not-configured' }
  }
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...payload, page: window.location.href })
    })
    const data = await res.json()
    return { ok: data.ok === true, error: data.error }
  } catch {
    return { ok: false, error: 'network' }
  }
}
