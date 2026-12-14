// Paper plane flights for the contact form, drawn with the Web Animations API.
// The plane is a copy of the orbiting Send icon, placed in the "sky": the wrapper
// around the form card. z-index 20 flies in front of the card, 0 flies behind it,
// where the card's frosted glass blurs it.

const FRONT = 20
const BEHIND = 0
const COLOR = '#ff8a1f'

const makePlane = (sky, icon, size = 16) => {
  const el = document.createElement('span')
  el.setAttribute('aria-hidden', 'true')
  el.innerHTML = icon
  Object.assign(el.style, {
    position: 'absolute',
    left: '0px',
    top: '0px',
    width: `${size}px`,
    height: `${size}px`,
    marginLeft: `${-size / 2}px`,
    marginTop: `${-size / 2}px`,
    display: 'flex',
    color: COLOR,
    pointerEvents: 'none',
    filter: 'drop-shadow(0 0 6px rgba(255, 138, 31, 0.6))',
    zIndex: String(FRONT),
  })
  sky.appendChild(el)
  return el
}

// Smooth curve through the given points (Catmull-Rom), sampled n + 1 times.
const curve = (pts, n) => {
  const P = [pts[0], ...pts, pts[pts.length - 1]]
  const segs = pts.length - 1
  const out = []
  for (let i = 0; i <= n; i++) {
    const u = (i / n) * segs
    const s = Math.min(Math.floor(u), segs - 1)
    const t = u - s
    const [a, b, c, d] = [P[s], P[s + 1], P[s + 2], P[s + 3]]
    const f = (p0, p1, p2, p3) =>
      0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t)
    out.push({ x: f(a.x, b.x, c.x, d.x), y: f(a.y, b.y, c.y, d.y), progress: u / segs })
  }
  return out
}

// Heading of travel in degrees at each sample, unwrapped so the plane never spins the long way round.
// The Send icon's nose points up-right, so +45 lines it up with the direction of travel.
const headings = (samples) => {
  const out = []
  let prev = null
  samples.forEach((p, i) => {
    const q = samples[Math.min(i + 1, samples.length - 1)]
    const o = samples[Math.max(i - 1, 0)]
    let deg = (Math.atan2(q.y - o.y, q.x - o.x) * 180) / Math.PI + 45
    if (prev !== null) {
      while (deg - prev > 180) deg -= 360
      while (deg - prev < -180) deg += 360
    }
    out.push(deg)
    prev = deg
  })
  return out
}

const centreIn = (rect, sky) => {
  const s = sky.getBoundingClientRect()
  return { x: rect.left + rect.width / 2 - s.left, y: rect.top + rect.height / 2 - s.top }
}

// Valid form: take off, dip under the card's bottom edge, then cross behind the card and out past its top-right corner.
export const flyAway = ({ sky, from, icon }) => {
  const W = sky.offsetWidth
  const H = sky.offsetHeight
  const p0 = centreIn(from, sky)
  const pts = [
    p0,
    { x: p0.x + 48, y: H + 40 },
    { x: W * 0.55, y: H * 0.5 },
    { x: W + 40, y: -56 },
  ]
  const samples = curve(pts, 48)
  const angles = headings(samples)
  const plane = makePlane(sky, icon)
  const frames = samples.map((p, i) => {
    const behind = p.progress > 1 / 3
    // Grows on the way out so that behind the card it is large enough to glow through the frosted glass
    const scale = behind ? 2.6 + 0.5 * Math.sin((p.progress - 1 / 3) * 1.5 * Math.PI) : 1 + 1.6 * (p.progress * 3)
    return {
      offset: i / (samples.length - 1),
      transform: `translate(${p.x}px, ${p.y}px) rotate(${angles[i]}deg) scale(${scale})`,
      zIndex: behind ? BEHIND : FRONT,
      opacity: p.progress > 0.9 ? 1 - (p.progress - 0.9) * 10 : 1,
    }
  })
  plane.style.filter = 'drop-shadow(0 0 4px rgba(255, 138, 31, 0.9)) drop-shadow(0 0 10px rgba(255, 138, 31, 0.6))'
  const anim = plane.animate(frames, { duration: 1700, easing: 'cubic-bezier(0.45, 0, 0.25, 1)', fill: 'forwards' })
  return anim.finished.catch(() => {}).finally(() => plane.remove())
}

// Three jagged pieces of the plane, cut along a crack.
const PIECES = [
  { clip: 'polygon(0 0, 60% 0, 45% 45%, 0 60%)', dx: -34, rot: -140 },
  { clip: 'polygon(60% 0, 100% 0, 100% 55%, 45% 45%)', dx: 30, rot: 120 },
  { clip: 'polygon(0 60%, 45% 45%, 100% 55%, 100% 100%, 0 100%)', dx: -6, rot: 200 },
]

// Incomplete form: fly at the first empty field, wobble, smash into it and break apart.
export const crash = ({ sky, from, target, icon, onImpact }) => {
  const p0 = centreIn(from, sky)
  const t = target.getBoundingClientRect()
  const s = sky.getBoundingClientRect()
  const hit = { x: Math.min(t.right - s.left - 28, p0.x + 260), y: t.top + t.height / 2 - s.top }
  const mid = { x: (p0.x + hit.x) / 2 + 30, y: Math.min(p0.y, hit.y) - 40 }
  const samples = curve([p0, mid, hit], 30)
  const angles = headings(samples)
  const plane = makePlane(sky, icon)
  const frames = samples.map((p, i) => {
    const wobble = Math.sin(p.progress * Math.PI * 5) * 14 * (1 - p.progress * 0.5)
    return {
      offset: i / (samples.length - 1),
      transform: `translate(${p.x}px, ${p.y}px) rotate(${angles[i] + wobble}deg) scale(1.3)`,
    }
  })
  const flight = plane.animate(frames, { duration: 750, easing: 'cubic-bezier(0.55, 0, 0.9, 0.6)', fill: 'forwards' })

  return flight.finished
    .catch(() => {})
    .then(() => {
      plane.remove()
      onImpact?.()

      // Impact ring
      const ring = document.createElement('span')
      Object.assign(ring.style, {
        position: 'absolute',
        left: `${hit.x - 14}px`,
        top: `${hit.y - 14}px`,
        width: '28px',
        height: '28px',
        borderRadius: '9999px',
        border: `2px solid ${COLOR}`,
        pointerEvents: 'none',
        zIndex: String(FRONT),
      })
      sky.appendChild(ring)
      const ringAnim = ring.animate(
        [
          { transform: 'scale(0.3)', opacity: 0.9 },
          { transform: 'scale(2.2)', opacity: 0 },
        ],
        { duration: 450, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      )

      // The field flinches
      target.animate(
        [
          { transform: 'translateX(0)' },
          { transform: 'translateX(-6px)' },
          { transform: 'translateX(5px)' },
          { transform: 'translateX(-3px)' },
          { transform: 'translateX(0)' },
        ],
        { duration: 380, easing: 'ease-out' }
      )

      // The plane breaks into pieces that tumble and fall
      const end = angles[angles.length - 1]
      const pieces = PIECES.map(({ clip, dx, rot }) => {
        const piece = makePlane(sky, icon)
        piece.style.clipPath = clip
        piece.style.filter = 'none'
        const a = piece.animate(
          [
            { transform: `translate(${hit.x}px, ${hit.y}px) rotate(${end}deg) scale(1.3)`, opacity: 1 },
            { offset: 0.3, transform: `translate(${hit.x + dx * 0.6}px, ${hit.y - 16}px) rotate(${end + rot * 0.4}deg) scale(1.3)`, opacity: 1 },
            { transform: `translate(${hit.x + dx}px, ${hit.y + 80}px) rotate(${end + rot}deg) scale(1.1)`, opacity: 0 },
          ],
          { duration: 900, easing: 'cubic-bezier(0.3, 0, 0.7, 1)', fill: 'forwards' }
        )
        return a.finished.catch(() => {}).finally(() => piece.remove())
      })

      return Promise.all([...pieces, ringAnim.finished.catch(() => {}).finally(() => ring.remove())])
    })
}
