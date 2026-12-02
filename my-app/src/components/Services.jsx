import { useState } from 'react'
import { SERVICES } from '../data/services'
import Reveal from './Reveal'
import '../styles/services.css'

function FlipCard({ service: { Icon, title, description }, index }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <Reveal className={`flip ${flipped ? 'flip--flipped' : ''}`} index={index}>
      <button type="button" className="flip__button" aria-pressed={flipped} onClick={() => setFlipped((f) => !f)}>
        <span className="sr-only">{title}: {description}</span>
        <span className="flip__inner" aria-hidden="true">
          <span className="flip__face flip__front">
            <span className="flip__num">{String(index + 1).padStart(2, '0')}</span>
            <span className="flip__icon"><Icon /></span>
            <span className="flip__title">{title}</span>
            <span className="flip__hint">Tap to learn more ↻</span>
          </span>
          <span className="flip__face flip__back">
            <span className="flip__label">{title}</span>
            <span className="flip__desc">{description}</span>
            <span className="flip__hint">↺ Flip back</span>
          </span>
        </span>
      </button>
    </Reveal>
  )
}

export default function Services() {
  return (
    <section className="section section--surface">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">{SERVICES.eyebrow}</span>
          <h2 className="heading-lg">{SERVICES.title}</h2>
          <p className="lead">{SERVICES.intro}</p>
        </div>
        <div className="services-grid">
          {SERVICES.items.map((s, i) => <FlipCard key={s.title} service={s} index={i} />)}
        </div>
      </div>
    </section>
  )
}
