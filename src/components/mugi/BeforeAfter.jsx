import { useRef, useState } from 'react'
import { BEFORE_AFTER } from '../../data'

function Slide({ item }) {
  const [pos, setPos] = useState(50)
  const dragging = useRef(false)
  const frameRef = useRef(null)

  const setFromClientX = (clientX) => {
    const el = frameRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const p = Math.max(2, Math.min(98, ((clientX - r.left) / r.width) * 100))
    setPos(p)
  }

  const onPointerDown = (e) => {
    dragging.current = true
    e.currentTarget.setPointerCapture?.(e.pointerId)
    setFromClientX(e.clientX)
  }
  const onPointerMove = (e) => {
    if (!dragging.current) return
    setFromClientX(e.clientX)
  }
  const onPointerUp = () => { dragging.current = false }

  return (
    <figure style={{ margin: 0 }} data-reveal>
      <div
        ref={frameRef}
        className="mhf-ba-frame"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <div className="mhf-ba-side mhf-ba-after">
          {item.afterImg ? (
            <img src={item.afterImg} alt={item.afterPh} draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          ) : (
            <span className="mhf-ba-ph">{item.afterPh}</span>
          )}
        </div>
        <div className="mhf-ba-before-clip" style={{ width: `${pos}%` }}>
          <div className="mhf-ba-before-inner" style={{ width: `${(10000 / pos).toFixed(2)}%` }}>
            {item.beforeImg ? (
              <img src={item.beforeImg} alt={item.beforePh} draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            ) : (
              <span className="mhf-ba-ph">{item.beforePh}</span>
            )}
          </div>
        </div>
        <div className="mhf-ba-handle-track" style={{ left: `${pos}%` }}>
          <span className="mhf-ba-handle-dot">↔</span>
        </div>
        <span className="mhf-mono mhf-ba-tag before">BEFORE</span>
        <span className="mhf-mono mhf-ba-tag after">AFTER</span>
      </div>
      <figcaption className="mhf-ba-caption">{item.caption}</figcaption>
    </figure>
  )
}

export default function BeforeAfter() {
  return (
    <section id="before" className="mhf-section mhf-section-dark">
      <div className="mhf-wrap">
        <div data-reveal style={{ maxWidth: 680, marginBottom: 'clamp(30px,5vh,50px)' }}>
          <p className="mhf-mono mhf-eyebrow on-dark">Before &amp; after</p>
          <h2 className="mhf-h2" style={{ marginBottom: 16 }}>Drag the handle. Same floor, both times.</h2>
          <p className="mhf-lede on-dark">
            Most floors people plan to replace can be saved. These were sanded and refinished in place.
          </p>
        </div>

        <div className="mhf-ba-grid">
          {BEFORE_AFTER.map((item) => (
            <Slide key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
