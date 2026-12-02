import { JOIN_FORM } from '../data/links'
import { ArrowIcon } from './Icons'
import Reveal from './Reveal'
import '../styles/team.css'

export default function JoinTeamCTA() {
  return (
    <section className="section section--navy">
      <Reveal className="container join">
        <div className="join__body">
          <span className="eyebrow">Join Us</span>
          <h2 className="heading-lg">Want to be part of <span className="accent">Constellate?</span></h2>
        </div>
        <div className="join__body">
          <p className="lead">We recruit driven students from universities across the country.</p>
          <a className="btn btn--gold" href={JOIN_FORM} target="_blank" rel="noopener noreferrer">Apply Now <ArrowIcon /></a>
        </div>
      </Reveal>
    </section>
  )
}
