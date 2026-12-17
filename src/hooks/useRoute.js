// A very small "router".
// It reads the part after "#" in the address bar:
//    mysite.com/#about  ->  "about"
//    mysite.com/        ->  "home"
// When the hash changes, React re-renders and shows the matching page.

import { useState, useEffect } from 'react'

function readRoute() {
  return window.location.hash.replace('#', '') || 'home'
}

export default function useRoute() {
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    function onChange() {
      setRoute(readRoute())
      window.scrollTo(0, 0) // new page starts at the top
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange) // cleanup
  }, [])

  return route
}

// Scroll smoothly to an element that has the given id
export function scrollToId(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// Open another page, e.g. goTo('projects')  ->  address bar shows  #projects
export function goTo(page) {
  window.location.hash = page
}
