import Reveal from '../components/Reveal'
import Photo from '../components/Photo'
import NoBreak from '../components/NoBreak'
import { ABOUT_PAGE as A, VALUES, EDGE_POINTS } from '../data/content'
import { goTo } from '../hooks/useRoute'

export default function About() {
  return (
    <>
      {/* Page banner with photo */}
      <section className="banner">
        <Photo name="wide" className="bg-photo" />
        <div className="bg-shade" />
        <div className="container banner-inner">
          <p className="crumbs"><a href="#home">Home</a> / {A.crumb}</p>
          <h1><NoBreak text={A.title} /></h1>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container story">
          <Reveal>
            <p className="kicker"><i /> {A.who}</p>
            <h2>{A.storyTitle}</h2>
            <p className="lead">{A.intro}</p>
            <Photo name="warehouse" className="story-photo" />
          </Reveal>
          <Reveal delay={150}>
            <h3>{A.visionTitle}</h3>
            <p>{A.v1}</p>
            <p>{A.v2}</p>
            <button className="btn btn-dark" onClick={() => goTo('contact')}>{A.button} <b>→</b></button>
          </Reveal>
        </div>
      </section>

      {/* Principles */}
      <section className="section principles">
        <div className="container">
          <Reveal>
            <h2>{A.principlesTitle}</h2>
            <p className="big-quote">{A.principles}</p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section" id="values">
        <div className="container">
          <h2 className="values-title">{A.valuesTitle}</h2>
          <div className="value-grid">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 100}>
                <article className="value">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section edge-section" id="why">
        <div className="container edge">
          <Reveal>
            <Photo name="towers" className="edge-photo" />
          </Reveal>
          <Reveal delay={150}>
            <p className="kicker"><i /> {A.whyLabel}</p>
            <h2>{A.whyTitle}</h2>
            <p className="lead">{A.whyText}</p>
            <ul className="edge-list tl-v">
              {EDGE_POINTS.map((p, i) => <li key={p} style={{ '--i': i }}><span className="tl-dot" aria-hidden="true">✓</span>{p}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  )
}
