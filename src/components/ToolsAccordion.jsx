// "Powerful CRE Investment Tools" — a horizontal accordion.
// Six tall panels sit side by side. Hover (or focus / tap) one and it opens
// to show its photo, title and sentence; the others fold back to a thin strip
// with a rotated title. Every title and sentence stays in the page for readers.
import { useState } from 'react'
import Icon from './Icon'
import { showLocal } from './Photo'
import Reveal from './Reveal'
import { TOOLS, PHOTOS } from '../data/content'

export default function ToolsAccordion() {
  const [active, setActive] = useState(0)   // index of the open panel

  return (
    <Reveal>
      <div className="acc" role="list">
        {TOOLS.map((tool, i) => {
          const photo = PHOTOS[tool.photo]
          const open = i === active
          return (
            <button
              key={tool.id}
              type="button"
              role="listitem"
              className={`acc-panel${open ? ' is-open' : ''}`}
              aria-expanded={open}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <img className="acc-img" src={photo.src} alt="" loading="lazy" onError={e => showLocal(e, photo.fallback)} />
              <span className="acc-shade" />
              <span className="acc-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="acc-icon"><Icon name={tool.icon} size={18} /></span>

              {/* folded: rotated title */}
              <span className="acc-vert" aria-hidden="true">{tool.title}</span>

              {/* open: horizontal title + sentence */}
              <span className="acc-body">
                <span className="acc-name">{tool.title}</span>
                <span className="acc-text">{tool.text}</span>
              </span>
            </button>
          )
        })}
      </div>
    </Reveal>
  )
}
