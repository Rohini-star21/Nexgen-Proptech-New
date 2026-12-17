import { useState } from 'react'
import Logo from './Logo'
import Search from './Search'
import Icon from './Icon'
import { NAV_LINKS } from '../data/content'
import { goTo } from '../hooks/useRoute'

// route = open page, theme = "light" | "dark"
export default function Navbar({ route, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" aria-label="NexGen Proptech home"><Logo /></a>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main">
          {NAV_LINKS.map(link => (
            <a key={link.page} href={`#${link.page}`}
               className={route === link.page ? 'active' : ''}
               onClick={e => { e.preventDefault(); setMenuOpen(false); goTo(link.page) }}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          {/* SEARCH icon */}
          <button className="icon-btn" onClick={() => setSearchOpen(true)} aria-label="Search">
            <Icon name="search" size={18} />
          </button>
          {/* DARK / LIGHT toggle */}
          <button className="theme-switch" role="switch" aria-checked={theme === 'dark'} onClick={onToggleTheme} aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}>
            <span className="knob"><Icon name={theme === 'light' ? 'moon' : 'sun'} size={13} /></span>
          </button>
          <button className="burger icon-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" aria-expanded={menuOpen}>
            <i /><i /><i />
          </button>
        </div>
      </div>
      {searchOpen && <Search onClose={() => setSearchOpen(false)} />}
    </header>
  )
}
