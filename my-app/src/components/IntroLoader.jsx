import { useEffect, useState } from 'react'
import '../styles/intro.css'

// Paths copied unchanged from public/brand/logomark.svg (extracted from the brand guide PDF).
const DIAGONAL_STAR = 'M49.290,61.496L37.226,36.046L62.675,48.111L88.125,36.046L76.061,61.496L88.125,86.946L62.675,74.881L37.226,86.946L49.290,61.496'
const C_RING = 'M61.311,102.628C38.594,102.628 20.179,84.213 20.179,61.496C20.179,38.780 38.594,20.364 61.311,20.364C78.339,20.364 92.949,30.711 99.199,45.461L115.339,38.372C106.359,17.418 85.552,2.736 61.311,2.736C28.859,2.736 2.551,29.044 2.551,61.496C2.551,93.948 28.859,120.256 61.311,120.256C85.552,120.256 106.359,105.574 115.339,84.620L99.199,77.532C92.949,92.281 78.339,102.628 61.311,102.628'
const GOLD_STAR = 'M54.986,53.807L62.676,25.505L70.365,53.807L98.667,61.497L70.365,69.186L62.676,97.488L54.986,69.186L26.684,61.497L54.986,53.807'
const HUB = 'M62.675,65.177C60.642,65.177 58.994,63.529 58.994,61.496C58.994,59.464 60.642,57.816 62.675,57.816C64.708,57.816 66.356,59.464 66.356,61.496C66.356,63.529 64.708,65.177 62.675,65.177ZM62.675,54.804C58.979,54.804 55.983,57.801 55.983,61.496C55.983,65.192 58.979,68.188 62.675,68.188C66.371,68.188 69.367,65.192 69.367,61.496C69.367,57.801 66.371,54.804 62.675,54.804'

// Small four-point glints that twinkle around the star
const GLINTS = [
  { x: 92, y: 30, s: 1, d: 0.55 },
  { x: 34, y: 92, s: 0.8, d: 0.75 },
  { x: 98, y: 88, s: 0.65, d: 0.95 },
  { x: 30, y: 34, s: 0.7, d: 1.1 },
]
const glint = 'M0,-6 L1.2,-1.2 L6,0 L1.2,1.2 L0,6 L-1.2,1.2 L-6,0 L-1.2,-1.2 Z'

const SPARKLE_MS = 1500 // mark appears, star sparkles
const OPEN_MS = 900 // circle opens to reveal the page

export default function IntroLoader() {
  const [phase, setPhase] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'done' : 'sparkle')

  useEffect(() => {
    if (phase === 'done') return
    const root = document.documentElement
    root.classList.add('intro-active') // holds page animations and scrolling until the reveal
    const open = setTimeout(() => { setPhase('open'); root.classList.remove('intro-active') }, SPARKLE_MS)
    const done = setTimeout(() => setPhase('done'), SPARKLE_MS + OPEN_MS)
    return () => { clearTimeout(open); clearTimeout(done); root.classList.remove('intro-active') }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps -- runs once per full page load

  if (phase === 'done') return null

  return (
    <div className={`intro intro--${phase}`} aria-hidden="true" onClick={() => setPhase('done')}>
      <svg className="intro__mark" viewBox="0 0 118 123">
        <defs>
          <radialGradient id="intro-glow">
            <stop offset="0" stopColor="#ECB926" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ECB926" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle className="intro__glow" cx="62.675" cy="61.496" r="34" fill="url(#intro-glow)" />
        <path className="intro__ring" fill="#26255E" d={C_RING} />
        <path className="intro__diag" fill="#26255E" d={DIAGONAL_STAR} />
        <path className="intro__star" fill="#ECB926" d={GOLD_STAR} />
        <path className="intro__hub" fill="#26255E" d={HUB} />
        {GLINTS.map((g, i) => (
          <path key={i} className="intro__glint" fill="#ECB926" d={glint}
            style={{ '--x': `${g.x}px`, '--y': `${g.y}px`, '--s': g.s, animationDelay: `${g.d}s` }} />
        ))}
      </svg>
    </div>
  )
}
