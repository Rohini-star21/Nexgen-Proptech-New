import { useState } from 'react'
import Photo from './Photo'
import { NEWSLETTER } from '../data/content'
import { sendForm } from '../lib/sendForm'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | error | sending | done | failed
  const [trap, setTrap] = useState('') // hidden anti-spam field

  async function handleSubmit(e) {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) return setStatus('error')
    setStatus('sending')
    const result = await sendForm({ type: 'newsletter', email, website: trap }) // emailed through Google Apps Script
    if (result.ok) { setStatus('done'); setEmail('') } else setStatus('failed')
  }

  return (
    <section className="newsletter-section">
      <Photo name="wide" className="bg-photo" />
      <div className="bg-shade red" />
      <div className="container newsletter-grid">
        <div>
          <p className="kicker light"><i /> {NEWSLETTER.label}</p>
          <h2>{NEWSLETTER.title}</h2>
          <p>{NEWSLETTER.text}</p>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="nl-email">{NEWSLETTER.prompt}</label>
          <div className="nl-row">
            <input id="nl-email" type="email" placeholder={NEWSLETTER.placeholder} value={email}
                   onChange={e => { setEmail(e.target.value); setStatus('idle') }} />
            <input className="hp" type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" value={trap} onChange={e => setTrap(e.target.value)} />
            <button className="btn btn-dark" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : NEWSLETTER.button}</button>
          </div>
          {status === 'error' && <p className="form-err">Please enter a valid email address.</p>}
          {status === 'done' && <p className="form-ok">Thank you for subscribing! We will keep you updated.</p>}
          {status === 'failed' && <p className="form-err">Sorry, we could not subscribe you right now. Please try again later.</p>}
        </form>
      </div>
    </section>
  )
}
