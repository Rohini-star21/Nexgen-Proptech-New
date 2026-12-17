import { useState } from 'react'
import { FAQS } from '../data/content'

// Accordion. All answers start OPEN so every word is visible;
// click a question to close or open it.
export default function Faq() {
  const [closed, setClosed] = useState([]) // list of question numbers that are closed

  function toggle(i) {
    setClosed(closed.includes(i) ? closed.filter(n => n !== i) : [...closed, i])
  }

  return (
    <div className="faq">
      {FAQS.map((item, i) => {
        const isOpen = !closed.includes(i)
        return (
          <div className={`faq-item ${isOpen ? 'open' : ''}`} key={item.q}>
            <button onClick={() => toggle(i)} aria-expanded={isOpen}>
              <em>{String(i + 1).padStart(2, '0')}</em>
              <span>{item.q}</span>
              <i>{isOpen ? '−' : '+'}</i>
            </button>
            <div className="faq-answer">
              <div>
                <p>{item.a}</p>
                {item.list && <ul>{item.list.map(l => <li key={l}>{l}</li>)}</ul>}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
