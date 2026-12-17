import { useState, useEffect, useRef } from 'react'
import { goTo, scrollToId } from '../hooks/useRoute'
import { TOOLS, FAQS, INSIGHTS, VALUES, EDGE_POINTS, PROJECTS, ABOUT_US, ABOUT_PAGE, CONTACT, PROCESS, EXPLORE } from '../data/content'

// 1) Build a list of everything that can be searched.
//    page = which page it lives on, id = section to scroll to (optional)
const INDEX = [
  { title: EXPLORE.title, text: EXPLORE.text, page: 'home', id: 'opportunities' },
  { title: ABOUT_US.title, text: ABOUT_US.p1 + ' ' + ABOUT_US.p2, page: 'home', id: 'about-us' },
  { title: INSIGHTS.title, text: INSIGHTS.text + ' ' + INSIGHTS.list.join(' '), page: 'home', id: 'insights' },
  ...TOOLS.map(t => ({ title: t.title, text: t.text, page: 'home', id: 'tools' })),
  { title: PROCESS.title, text: PROCESS.text, page: 'home', id: 'process' },
  ...FAQS.map(f => ({ title: f.q, text: f.a + ' ' + (f.list || []).join(' '), page: 'home', id: 'faq' })),
  { title: ABOUT_PAGE.title, text: ABOUT_PAGE.intro, page: 'about' },
  { title: ABOUT_PAGE.visionTitle, text: ABOUT_PAGE.v1 + ' ' + ABOUT_PAGE.v2, page: 'about' },
  { title: ABOUT_PAGE.principlesTitle, text: ABOUT_PAGE.principles, page: 'about' },
  ...VALUES.map(v => ({ title: v.title, text: v.text, page: 'about', id: 'values' })),
  { title: ABOUT_PAGE.whyTitle, text: ABOUT_PAGE.whyText + ' ' + EDGE_POINTS.join(' '), page: 'about', id: 'why' },
  { title: PROJECTS.title, text: PROJECTS.text, page: 'projects' },
  ...PROJECTS.cards.map(c => ({ title: c.title, text: c.text, page: 'projects' })),
  { title: PROJECTS.expectTitle, text: PROJECTS.expectText + ' ' + PROJECTS.expectList.join(' '), page: 'projects', id: 'expect' },
  { title: CONTACT.title, text: CONTACT.text + ' ' + CONTACT.email + ' ' + CONTACT.place, page: 'contact' },
]
const PAGE_NAMES = { home: 'Home', about: 'About', projects: 'Projects', contact: 'Contact' }

// 2) The pop-up search box
export default function Search({ onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()                       // cursor goes in the box
    const onKey = e => e.key === 'Escape' && onClose() // Esc closes
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const q = query.trim().toLowerCase()
  const results = q.length < 2 ? [] : INDEX.filter(item => (item.title + ' ' + item.text).toLowerCase().includes(q)).slice(0, 8)

  function open(item) {
    onClose()
    goTo(item.page)
    if (item.id) setTimeout(() => scrollToId(item.id), 200)
  }

  return (
    <div className="search-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Search">
      <div className="search-box" onClick={e => e.stopPropagation()}>
        <div className="search-input">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
          <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} placeholder="Search NexGen Proptech..." aria-label="Search" />
          <button onClick={onClose} aria-label="Close search">Esc</button>
        </div>
        <ul className="search-results">
          {q.length >= 2 && results.length === 0 && <li className="empty">No results for “{query}”.</li>}
          {results.map((item, i) => (
            <li key={i}>
              <button onClick={() => open(item)}>
                <span className="tagline">{PAGE_NAMES[item.page]}</span>
                <strong>{item.title}</strong>
                <small>{item.text.slice(0, 110)}…</small>
              </button>
            </li>
          ))}
          {q.length < 2 && <li className="empty">Type at least 2 letters — try “tax”, “escrow” or “warehouse”.</li>}
        </ul>
      </div>
    </div>
  )
}
