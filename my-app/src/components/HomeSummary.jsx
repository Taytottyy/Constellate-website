import { Link } from 'react-router-dom'
import { ArrowIcon } from './Icons'
import Reveal from './Reveal'
import '../styles/home.css'

// A short teaser of another page for the Home page: heading, a link to the full page, and a row of items with optional bullets.
// Content comes from src/data so the full page and this teaser never drift apart.
export default function HomeSummary({ eyebrow, title, linkTo, linkLabel, items }) {
  return (
    <section className="section home-summary-section">
      <div className="container"><div className="home-summary">
        <div className="home-summary__head">
          <div className="home-summary__heading">
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="heading-lg">{title}</h2>
          </div>
          <Link to={linkTo} className="home-summary__link">{linkLabel} <ArrowIcon /></Link>
        </div>
        <ol className="home-summary__items">
          {items.map((item, i) => (
            <Reveal as="li" key={item.title} index={i}>
              <span className="home-summary__mark">{item.mark}</span>
              <span className="home-summary__title">{item.title}</span>
              {item.points && (
                <ul className="home-summary__points">
                  {item.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              )}
            </Reveal>
          ))}
        </ol>
      </div></div>
    </section>
  )
}
