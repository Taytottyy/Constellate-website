import { universities } from '../data/universities'
import '../styles/home.css'

const Logos = ({ copy }) => (
  <ul aria-hidden={copy || undefined}>
    {universities.map((u) => (
      <li key={u.name}>
        <img src={u.logo} style={{ height: `calc(var(--logo-h) * ${u.size})` }} alt={copy ? '' : `${u.name} logo`} />
      </li>
    ))}
  </ul>
)

export default function UniversityBanner() {
  return (
    <section className="universities" aria-label="Universities our members attend">
      <div className="container">
        <p className="universities__label">Our members are from</p>
      </div>
      <div className="marquee">
        {/* Two identical lists; sliding by exactly one list's width loops with no seam. The copy is hidden from screen readers. */}
        <div className="marquee__track"><Logos /><Logos copy /></div>
      </div>
    </section>
  )
}
