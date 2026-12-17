// Shows one of the pictures defined in data/content.js (PHOTOS)
import { PHOTOS } from '../data/content'

// if the online HD photo cannot load, show the local copy
export function showLocal(e, local) {
  e.currentTarget.onerror = null
  e.currentTarget.src = local
}

export default function Photo({ name, className = '' }) {
  const p = PHOTOS[name]
  return <img className={`photo ${className}`} src={p.src} alt={p.alt} loading="lazy" onError={e => showLocal(e, p.fallback)} />
}
