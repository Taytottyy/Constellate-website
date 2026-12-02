import { useEffect, useRef } from 'react'

const GOLD = '236, 185, 38' // brand #ECB926

// Sparse: one shooting star every 4–9 s, each lasting about a second.
const nextGap = () => 4000 + Math.random() * 5000
function spawnMeteor(w, h, now) {
  const angle = (Math.PI / 180) * (20 + Math.random() * 20) // heading down-right
  return {
    x: Math.random() * w * 0.7, y: Math.random() * h * 0.4,
    dx: Math.cos(angle), dy: Math.sin(angle),
    speed: 0.6 + Math.random() * 0.4, // px per ms
    length: 120 + Math.random() * 80,
    born: now, life: 900 + Math.random() * 500,
  }
}

// Twinkling stars joined into constellations when close together, plus optional shooting stars.
export default function ConstellationBackground({ shootingStars = false }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let stars = [], w = 0, h = 0, raf = 0
    let meteor = null, nextAt = performance.now() + 1500

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      w = canvas.offsetWidth; h = canvas.offsetHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = w < 640 ? 30 : w < 1024 ? 45 : 65
      stars = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.5 + 0.5, o: Math.random() * 0.5 + 0.3,
        speed: Math.random() * 0.002 + 0.0005, offset: i * 0.5,
      }))
      if (still) draw(0)
    }

    const drawMeteor = (t) => {
      if (!meteor && t >= nextAt) meteor = spawnMeteor(w, h, t)
      if (!meteor) return
      const age = t - meteor.born
      if (age > meteor.life) { meteor = null; nextAt = t + nextGap(); return }
      const p = age / meteor.life
      const fade = p < 0.15 ? p / 0.15 : 1 - (p - 0.15) / 0.85 // quick in, slow out
      const hx = meteor.x + meteor.dx * meteor.speed * age
      const hy = meteor.y + meteor.dy * meteor.speed * age
      const tx = hx - meteor.dx * meteor.length
      const ty = hy - meteor.dy * meteor.length
      const tail = ctx.createLinearGradient(hx, hy, tx, ty)
      tail.addColorStop(0, `rgba(255, 255, 255, ${0.9 * fade})`)
      tail.addColorStop(0.3, `rgba(${GOLD}, ${0.45 * fade})`)
      tail.addColorStop(1, `rgba(${GOLD}, 0)`)
      ctx.strokeStyle = tail
      ctx.lineWidth = 1.4
      ctx.lineCap = 'round'
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.stroke()
      ctx.fillStyle = `rgba(255, 255, 255, ${fade})`
      ctx.beginPath(); ctx.arc(hx, hy, 1.6, 0, Math.PI * 2); ctx.fill()
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      const max = w < 640 ? 120 : 160
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const d = Math.hypot(stars[i].x - stars[j].x, stars[i].y - stars[j].y)
          if (d < max) {
            ctx.strokeStyle = `rgba(${GOLD}, ${(1 - d / max) * 0.18})`
            ctx.lineWidth = 0.6
            ctx.beginPath(); ctx.moveTo(stars[i].x, stars[i].y); ctx.lineTo(stars[j].x, stars[j].y); ctx.stroke()
          }
        }
      }
      for (const s of stars) {
        const o = still ? s.o : s.o * (0.6 + 0.4 * Math.sin(t * s.speed + s.offset))
        ctx.fillStyle = s.r > 1.2 ? `rgba(${GOLD}, ${o})` : `rgba(255, 255, 255, ${o})`
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill()
      }
      if (shootingStars && !still) drawMeteor(t)
      if (!still) raf = requestAnimationFrame(draw)
    }

    resize()
    if (!still) raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(raf) }
  }, [shootingStars])

  return <canvas ref={ref} className="star-canvas" aria-hidden="true" />
}
