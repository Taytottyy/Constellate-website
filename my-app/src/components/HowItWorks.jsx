import { Link } from 'react-router-dom'
import { PROCESS, stepNumber } from '../data/process'
import { ArrowIcon } from './Icons'
import Reveal from './Reveal'
import '../styles/how-it-works.css'

export default function HowItWorks() {
  return (
    <section className="section section--surface">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">{PROCESS.eyebrow}</span>
          <h2 className="heading-lg">{PROCESS.title}</h2>
          <p className="lead">{PROCESS.intro}</p>
        </div>
        <ol className="steps">
          {PROCESS.steps.map((s, i) => (
            <Reveal as="li" className="step" key={s.title} index={i}>
              <span className="step__num">{stepNumber(i)}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </Reveal>
          ))}
        </ol>
        <div className="steps-cta">
          <Link to="/#contact" className="btn btn--navy">Get Started <ArrowIcon /></Link>
        </div>
      </div>
    </section>
  )
}
