import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'
import '../styles/transitions.css'

const TITLES = {
  '/': 'Constellate Strategy Group',
  '/how-it-works': 'How It Works | Constellate Strategy Group',
  '/services': 'Our Services | Constellate Strategy Group',
  '/team': 'Our Team | Constellate Strategy Group',
}

// Search-result snippet per page; '/' matches the description in index.html.
const DESCRIPTIONS = {
  '/': 'Constellate is an intercollegiate pro-bono consulting firm bridging the gap between ambitious student talent and under-resourced startups, small businesses, and nonprofits.',
  '/how-it-works': 'How a Constellate engagement works, from first conversation to final deliverable: structured, mentored, pro-bono consulting by university students.',
  '/services': 'Free, student-led consulting for small businesses, startups, and nonprofits: management, marketing, product, and research & operations, delivered by Constellate teams.',
  '/team': 'Meet the student leaders behind Constellate Strategy Group, an intercollegiate pro-bono consulting firm with members at universities across the country.',
}

// Page change in two halves, timed to match transitions.css:
// the soft yellow closes over the page, the route switches while covered, then it opens on the new page.
const CLOSE_MS = 550
const OPEN_MS = 900

// Takes over clicks on links to another page of this site, so the close can finish before the switch.
function useVeiledNavigation() {
  const navigate = useNavigate()
  const [veil, setVeil] = useState('idle') // 'idle' | 'closing' | 'opening'
  // `navigate` changes on every page change; reading it from a ref keeps the listener (and its timers) alive across the switch
  const navigateRef = useRef(navigate)
  useEffect(() => { navigateRef.current = navigate }, [navigate])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timers = []
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest('a[href]')
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return
      const url = new URL(a.href, window.location.href)
      // Other sites and #sections of the current page are left alone
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return
      // Capture phase runs before React Router's Link handler; marking the event handled stops its own navigation
      e.preventDefault()
      timers.forEach(clearTimeout)
      setVeil('closing')
      timers = [
        setTimeout(() => { navigateRef.current(url.pathname + url.search + url.hash); setVeil('opening') }, CLOSE_MS),
        setTimeout(() => setVeil('idle'), CLOSE_MS + OPEN_MS),
      ]
    }
    document.addEventListener('click', onClick, true)
    return () => { document.removeEventListener('click', onClick, true); timers.forEach(clearTimeout) }
  }, [])

  return veil
}

export default function Layout() {
  const { pathname, hash, key } = useLocation()
  const lastPath = useRef(pathname)
  const veil = useVeiledNavigation()

  // Router does not scroll on its own: go to the #section if there is one, else the top.
  // `key` changes on every click, so clicking the page you are already on (e.g. Home) also returns to the top.
  useEffect(() => {
    document.title = TITLES[pathname] ?? TITLES['/']
    document.querySelector('meta[name="description"]')?.setAttribute('content', DESCRIPTIONS[pathname] ?? DESCRIPTIONS['/'])
    const samePage = lastPath.current === pathname
    lastPath.current = pathname
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: samePage ? 'smooth' : 'instant' }) // a new page starts at the top; the same page glides up
  }, [pathname, hash, key])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      {veil !== 'idle' && <div className={`route-veil route-veil--${veil}`} aria-hidden="true" />}
      <Navbar />
      {/* Keyed by path: a new page remounts and replays its enter animation; #section jumps on the same page do not */}
      <main id="main" className="page-enter" key={pathname}><Outlet /></main>
      <Footer />
    </>
  )
}
