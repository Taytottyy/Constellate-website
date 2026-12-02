import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_LINKS } from '../data/links'
import FormButtons from './FormButtons'
import { CloseIcon, MenuIcon } from './Icons'
import '../styles/layout.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const solid = scrolled || open
  const close = () => setOpen(false)

  return (
    <>
      <header className={`navbar ${solid ? 'navbar--solid' : ''}`}>
        <div className="container navbar__inner">
          <Link to="/" className="navbar__logo" aria-label="Constellate Strategy Group home" onClick={close}>
            {/* Guide: full colour on white, white wordmark with gold arc on dark */}
            <img src={solid ? '/brand/constellate-primary.svg' : '/brand/constellate-reverse.svg'} alt="Constellate Strategy Group" />
          </Link>

          <nav aria-label="Main">
            <ul className="navbar__links">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} aria-current={!l.to.includes('#') && pathname === l.to ? 'page' : undefined}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__cta"><FormButtons small /></div>

          <button type="button" className="navbar__toggle" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      {open && (
        <div className="mobile-menu">
          <nav aria-label="Mobile">
            <ul>
              {NAV_LINKS.map((l) => <li key={l.to}><Link to={l.to} onClick={close}>{l.label}</Link></li>)}
            </ul>
          </nav>
          <div className="btn-row"><FormButtons light={false} onClick={close} /></div>
        </div>
      )}
    </>
  )
}
