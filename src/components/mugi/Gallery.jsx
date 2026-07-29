import { useEffect, useState } from 'react'
import PhotoTile from './PhotoTile'
import { GALLERY } from '../../data'

export default function Gallery() {
  const [lb, setLb] = useState(-1)

  useEffect(() => {
    if (lb < 0) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLb(-1)
      if (e.key === 'ArrowRight') setLb((i) => (i + 1) % GALLERY.length)
      if (e.key === 'ArrowLeft') setLb((i) => (i - 1 + GALLERY.length) % GALLERY.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lb])

  const item = lb >= 0 ? GALLERY[lb] : null

  return (
    <section id="gallery" className="mhf-section">
      <div className="mhf-wrap">
        <div className="mhf-section-head" data-reveal>
          <div className="mhf-section-head-max">
            <p className="mhf-mono mhf-eyebrow">Project gallery</p>
            <h2 className="mhf-h2">Recent work around the bay.</h2>
          </div>
          <p className="mhf-mono" style={{ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: '#a8ab97' }}>
            Click any photo to enlarge
          </p>
        </div>

        <div className="mhf-gallery-grid">
          {GALLERY.map((g, i) => (
            <button
              key={g.slot}
              type="button"
              className="mhf-gallery-item"
              style={{ aspectRatio: g.ratio }}
              onClick={() => setLb(i)}
              data-reveal
            >
              <PhotoTile src={g.img} label={g.ph} />
              <figcaption className="mhf-gallery-caption">{g.cap}</figcaption>
            </button>
          ))}
        </div>
      </div>

      {item && (
        <div className="mhf-lightbox-overlay" onClick={() => setLb(-1)}>
          <div className="mhf-lightbox-inner">
            {item.img ? (
              <img src={item.img} alt={item.cap} className="mhf-lightbox-img" onClick={(e) => e.stopPropagation()} />
            ) : (
              <div className="mhf-lightbox-empty" onClick={(e) => e.stopPropagation()}>
                {item.cap} — drop a photo into this tile on the page to fill it
              </div>
            )}
            <div className="mhf-lightbox-meta" onClick={(e) => e.stopPropagation()}>
              <span className="mhf-lightbox-caption">{item.cap}</span>
              <span className="mhf-mono mhf-lightbox-index">{lb + 1} / {GALLERY.length}</span>
            </div>
            <div className="mhf-lightbox-nav" onClick={(e) => e.stopPropagation()}>
              <button type="button" aria-label="Previous" onClick={() => setLb((lb - 1 + GALLERY.length) % GALLERY.length)}>←</button>
              <button type="button" aria-label="Next" onClick={() => setLb((lb + 1) % GALLERY.length)}>→</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
