import ConstellationBackground from './ConstellationBackground'
import FormButtons from './FormButtons'
import '../styles/home.css'

export default function Hero() {
  return (
    <section className="hero">
      <ConstellationBackground shootingStars />
      <div className="container hero__inner">
        <span className="eyebrow">Constellate Strategy Group</span>
        <h1>Student talent.<br />Real-world impact.</h1>
        <p className="lead">
          Pro-bono strategy for startups, small businesses, and nonprofits, delivered by student consultants.
        </p>
        <div className="btn-row"><FormButtons /></div>
      </div>
    </section>
  )
}
