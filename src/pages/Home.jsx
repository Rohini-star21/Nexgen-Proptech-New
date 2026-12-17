// Home page = sections from top to bottom. All words come from data/content.js
import Hero from '../components/Hero'
import Reveal from '../components/Reveal'
import Photo from '../components/Photo'
import NoBreak from '../components/NoBreak'
import ToolsAccordion from '../components/ToolsAccordion'
import Process from '../components/Process'
import Faq from '../components/Faq'
import Newsletter from '../components/Newsletter'
import { EXPLORE, ABOUT_US, INSIGHTS, TOOLS_HEAD, PROCESS, FAQ_TITLE, BUILT_FOR } from '../data/content'
import { goTo } from '../hooks/useRoute'

export default function Home() {
  return (
    <>
      <Hero />

      {/* Explore live opportunities */}
      <section className="section" id="opportunities">
        <div className="container">
          <div className="explore-head">
            <Reveal>
              <h2>{EXPLORE.title}</h2>
              <p className="lead">{EXPLORE.text}</p>
            </Reveal>
            <Reveal delay={150} className="counter">
              <strong>{EXPLORE.counterValue}</strong>
              <span>{EXPLORE.counterLabel}</span>
            </Reveal>
          </div>
          <div className="gallery">
            {['towers', 'warehouse', 'crane'].map((n, i) => (
              <Reveal key={n} delay={i * 100} className={`gallery-item g${i + 1}`}><Photo name={n} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About us */}
      <section className="section about-section" id="about-us">
        <div className="container about-preview">
          <Reveal className="about-media">
            <Photo name="wide" />
            <span className="red-tab">{ABOUT_US.label}</span>
          </Reveal>
          <Reveal delay={150}>
            <h2>{ABOUT_US.title}</h2>
            <p>{ABOUT_US.p1}</p>
            <p>{ABOUT_US.p2}</p>
          </Reveal>
        </div>
      </section>

      {/* Insights */}
      <section className="section" id="insights">
        <div className="container insights">
          <Reveal>
            <p className="kicker"><i /> {INSIGHTS.label}</p>
            <h2><NoBreak text={INSIGHTS.title} /></h2>
            <p className="lead">{INSIGHTS.text}</p>
          </Reveal>
          <Reveal delay={150}>
            <ul className="tl-v insight-list">
              {INSIGHTS.list.map((t, i) => <li key={t} style={{ '--i': i }}><span className="tl-dot">{String(i + 1).padStart(2, '0')}</span>{t}<b>↗</b></li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Tools */}
      <section className="section tools-section" id="tools">
        <div className="container">
          <div className="tools-head">
            <h2>{TOOLS_HEAD.title}</h2>
            <button className="btn btn-primary" onClick={() => goTo('contact')}>{TOOLS_HEAD.button} <b>→</b></button>
          </div>
          <ToolsAccordion />
        </div>
      </section>

      {/* Process */}
      <section className="section process-section" id="process">
        <div className="container">
          <p className="kicker light"><i /> {PROCESS.label}</p>
          <h2>{PROCESS.title}</h2>
          <Process />
          <div className="process-foot">
            <div>
              <span className="divider">{PROCESS.divider}</span>
              <h3>{PROCESS.sub}</h3>
            </div>
            <p>{PROCESS.text}</p>
            <button className="btn btn-light" onClick={() => goTo('projects')}>{PROCESS.button} <b>→</b></button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="container faq-wrap">
          <h2 className="faq-title">{FAQ_TITLE}</h2>
          <Faq />
        </div>
      </section>

      {/* Built for */}
      <section className="built">
        <Photo name="wide" className="bg-photo" />
        <div className="bg-shade" />
        <div className="container built-inner">
          <h2><NoBreak text={BUILT_FOR.title} /></h2>
          <div>
            <p>{BUILT_FOR.p1}</p>
            <p>{BUILT_FOR.p2}</p>
            <button className="btn btn-primary" onClick={() => goTo('contact')}>{BUILT_FOR.button} <b>→</b></button>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
