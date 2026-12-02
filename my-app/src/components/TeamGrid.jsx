import { executiveTeam } from '../data/team'
import { LinkedInIcon } from './Icons'
import Reveal from './Reveal'
import '../styles/team.css'

export default function TeamGrid() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Leadership</span>
          <h2 className="heading-lg">The executive team</h2>
        </div>
        <div className="team-grid">
          {executiveTeam.map((m, i) => (
            <Reveal as="article" className="member" key={m.name} index={i % 4}>
              <div className="member__photo"><img src={m.image} alt={m.name} loading="lazy" /></div>
              <div className="member__meta">
                <div>
                  <h3>{m.name}</h3>
                  <p>{m.role}</p>
                </div>
                {m.linkedinUrl && (
                  <a href={m.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`}><LinkedInIcon /></a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
