// 4-step process drawn as a timeline: numbered nodes joined by lines.
// When it scrolls into view the lines draw from step to step (see "13. TIMELINES" in styles.css).
import { PROCESS } from '../data/content'
import Reveal from './Reveal'

export default function Process() {
  return (
    <Reveal>
      <ol className="tl-h">
        {PROCESS.steps.map((step, i) => (
          <li key={step} style={{ '--i': i }}>
            <span className="tl-node">0{i + 1}</span>
            <h3>{step}</h3>
          </li>
        ))}
      </ol>
    </Reveal>
  )
}
