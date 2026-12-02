import { Link } from 'react-router-dom'
import { JOIN_FORM, NAV_LINKS, PARTNER_FORM, SOCIAL_LINKS } from '../data/links'
import { InstagramIcon, LinkedInIcon } from './Icons'
import '../styles/layout.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <img className="footer__logo" src="/brand/constellate-reverse.svg" alt="Constellate Strategy Group" />
            <p className="footer__blurb">
              An intercollegiate pro-bono consulting firm bridging the gap between ambitious student talent and
              under-resourced startups, small businesses, and nonprofits.
            </p>
          </div>
          <div>
            <h2>Explore</h2>
            <ul>{NAV_LINKS.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Get Involved</h2>
            <ul>
              <li><a href={PARTNER_FORM} target="_blank" rel="noopener noreferrer">Partner With Us</a></li>
              <li><a href={JOIN_FORM} target="_blank" rel="noopener noreferrer">Join Our Team</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Constellate Strategy Group. All rights reserved.</p>
          <div className="footer__social">
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Constellate on LinkedIn"><LinkedInIcon /></a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Constellate on Instagram"><InstagramIcon /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
