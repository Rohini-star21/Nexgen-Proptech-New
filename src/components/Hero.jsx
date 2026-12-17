import Photo, { showLocal } from './Photo'
import BuildingSign from './BuildingSign'
import { HERO, PHOTOS } from '../data/content'
import { goTo } from '../hooks/useRoute'

// Shows the heading and BOTH original hero messages (with their buttons).
export default function Hero() {
  const words = HERO.title.split(' ')
  const last = words.pop() // last word gets the logo red

  return (
    <section className="hero">
      <img className="photo hero-bg" src={PHOTOS.heroBg.src} alt="" onError={e => showLocal(e, PHOTOS.heroBg.fallback)} />
      <div className="hero-shade" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="kicker">{HERO.eyebrow}</p>
          <h1>{words.join(' ')} <span>{last}</span></h1>

          <div className="hero-points">
            {HERO.slides.map((slide, i) => (
              <div className="hero-point" key={slide.button}>
                <p>{slide.text}</p>
                <button className={`btn ${i === 0 ? 'btn-primary' : 'btn-blue'}`} onClick={() => goTo(slide.to)}>{slide.button} <b>→</b></button>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-photos">
          <div className="hero-frame sign-host">
            <Photo name="full" className="hero-main" />
            <BuildingSign />
            {/* company name, written top-to-bottom on the right edge of the photo */}
            <div className="hero-brand" aria-hidden="true">
              <span className="hb-name">NE<i>X</i>GEN</span>
              <span className="hb-sub">PROPTECH</span>
            </div>
          </div>
          <Photo name="lens" className="hero-small" />
          <span className="hero-block" />
        </div>
      </div>
    </section>
  )
}
