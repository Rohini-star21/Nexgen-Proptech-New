import { useState } from 'react'
import Photo from '../components/Photo'
import Icon from '../components/Icon'
import { CONTACT as C } from '../data/content'
import { sendForm } from '../lib/sendForm'

// Two-colour split layout: dark brand panel (info) + light panel (form)
export default function Contact() {
  // one object holds everything typed in the form
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' }) // website = hidden anti-spam field
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed

  // runs on every keystroke: copy the old values, change only the field being typed in
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setStatus('idle')
  }

  async function handleSubmit(e) {
    e.preventDefault() // don't reload the page
    const found = {}
    if (!form.name.trim()) found.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'Please enter a valid email address.'
    if (!form.message.trim()) found.message = 'Please write a message.'
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setStatus('sending')
    const result = await sendForm({ type: 'contact', ...form }) // emailed through Google Apps Script
    if (result.ok) {
      setStatus('sent')
      setForm({ name: '', email: '', message: '', website: '' })
    } else {
      setStatus('failed')
    }
  }

  return (
    <section className="contact-page">
      <div className="container">
        <div className="contact-split">
          {/* LEFT: dark panel with the information */}
          <div className="contact-left">
            <Photo name="lens" className="contact-bg" />
            <div className="contact-shade" />
            <div className="contact-left-inner">
              <p className="kicker light">{C.label}</p>
              <h1>{C.title}</h1>
              <p className="lead">{C.text}</p>
              <ul className="contact-list">
                <li><span><Icon name="envelope" size={18} /></span><a href={`mailto:${C.email}`}>{C.email}</a></li>
                <li><span><Icon name="location" size={18} /></span>{C.place}</li>
              </ul>
            </div>
          </div>

          {/* RIGHT: light panel with the form */}
          <form className="contact-right" onSubmit={handleSubmit} noValidate>
            <label>
              <span className="sr">{C.fields.name}</span>
              <input name="name" type="text" placeholder={C.fields.name} value={form.name} onChange={handleChange} />
              {errors.name && <em>{errors.name}</em>}
            </label>
            <label>
              <span className="sr">{C.fields.email}</span>
              <input name="email" type="email" placeholder={C.fields.email} value={form.email} onChange={handleChange} />
              {errors.email && <em>{errors.email}</em>}
            </label>
            <label>
              <span className="sr">{C.fields.message}</span>
              <textarea name="message" rows="7" placeholder={C.fields.message} value={form.message} onChange={handleChange} />
              {errors.message && <em>{errors.message}</em>}
            </label>
            {/* hidden field: people never see it, bots fill it, the script then ignores the message */}
            <input className="hp" name="website" type="text" tabIndex="-1" autoComplete="off" aria-hidden="true" value={form.website} onChange={handleChange} />
            <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : C.send}</button>
            {status === 'sent' && <p className="sent">Thank you! Your message has been sent. We will get back to you soon.</p>}
            {status === 'failed' && <p className="fail">Sorry, your message could not be sent right now. Please email us at {C.email}.</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
