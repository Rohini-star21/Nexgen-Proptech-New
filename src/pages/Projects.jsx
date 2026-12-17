import Reveal from '../components/Reveal'
import Photo from '../components/Photo'
import BuildingSign from '../components/BuildingSign'
import { PROJECTS as P } from '../data/content'
import { goTo } from '../hooks/useRoute'

export default function Projects() {
  return (
    <>
      {/* Intro */}
      <section className="page-intro">
        <div className="container intro-grid">
          <div>
            <p className="badge"><i /> {P.badge}</p>
            <h1>{P.title}</h1>
            <p className="lead">{P.text}</p>
          </div>
          <div className="intro-photo sign-host"><Photo name="full" /><BuildingSign /></div>
        </div>
      </section>

      {/* Three asset types */}
      <section className="section tight-top">
        <div className="container card-grid">
          {P.cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <article className="asset-card">
                <div className="asset-img"><Photo name={c.photo} /><span>0{i + 1}</span></div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* What to expect */}
      <section className="section alt-section" id="expect">
        <div className="container expect">
          <Reveal>
            <p className="kicker"><i /> {P.expectLabel}</p>
            <h2>{P.expectTitle}</h2>
            <p className="lead">{P.expectText}</p>
          </Reveal>
          <Reveal delay={150}>
            <ul className="edge-list tl-v">
              {P.expectList.map((item, i) => <li key={item} style={{ '--i': i }}><span className="tl-dot" aria-hidden="true">✓</span>{item}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Stay updated */}
      <section className="stay">
        <div className="container stay-inner">
          <h2>{P.stayLabel}</h2>
          <p>{P.stayText}</p>
          <button className="btn btn-light" onClick={() => goTo('contact')}>{P.stayButton} <b>→</b></button>
        </div>
      </section>
    </>
  )
}
