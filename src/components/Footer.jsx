import { useState, useEffect } from 'react'
import Icon from './Icon'
import { FOOTER } from '../data/content'
import { goTo } from '../hooks/useRoute'

// Footer: big sentence, CONTACT and KEY LINKS (vertical labels), then the legal line:
//   copyright (left)  |  Powered by (right). Follows the light / dark theme.
const SOCIALS = [
  { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/' },
  { name: 'Dribbble', icon: 'dribbble', url: 'https://dribbble.com/' },
  { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/' },
  { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/' },
]

export default function Footer() {
  const [showTop, setShowTop] = useState(false) // round button appears after scrolling
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const link = (page, label) => <a href={`#${page}`} onClick={e => { e.preventDefault(); goTo(page) }}>{label}</a>

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-main">
          <h2 className="footer-title">{FOOTER.tagline}</h2>

          <div className="fblock">
            <h4 className="vlabel">CONTACT</h4>
            <div>
              <p>{FOOTER.place}</p>
              <p><a href={`mailto:${FOOTER.email}`}>{FOOTER.email}</a></p>
              <div className="socials">
                <span>Socials:</span>
                {SOCIALS.map(s => (
                  <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} title={s.name}>
                    <Icon name={s.icon} size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="fblock">
            <h4 className="vlabel">KEY LINKS</h4>
            <div className="flinks">
              {link('home', 'Home')}
              {link('about', 'About')}
              {link('contact', 'Contact')}
              {link('projects', 'Projects')}
              <a href="#contact" onClick={e => { e.preventDefault(); goTo('contact') }}>Terms of Service</a>
              <a href="#contact" onClick={e => { e.preventDefault(); goTo('contact') }}>Privacy Policy</a>
            </div>
          </div>

        </div>

        <div className="footer-legal">
          <p>©{FOOTER.year}. {link('home', FOOTER.company)}. {FOOTER.copyright}</p>
          <p>Powered by <a href={FOOTER.poweredBy.url} target="_blank" rel="noreferrer"><strong>{FOOTER.poweredBy.label}</strong></a></p>
        </div>
      </div>

      {showTop && (
        <button type="button" className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span><Icon name="up" size={16} /></span>
          <b>{FOOTER.toTop}</b>
        </button>
      )}
    </footer>
  )
}
