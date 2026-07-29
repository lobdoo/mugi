import { CITIES } from '../../data'

export default function ServiceArea() {
  return (
    <section id="area" className="mhf-section mhf-section-alt">
      <div className="mhf-wrap">
        <div data-reveal style={{ maxWidth: 680, marginBottom: 'clamp(30px,5vh,46px)' }}>
          <p className="mhf-mono mhf-eyebrow">Service area</p>
          <h2 className="mhf-h2" style={{ marginBottom: 16 }}>Berkeley, Oakland, and the whole bay side.</h2>
          <p className="mhf-lede">
            The shaded area is where we work every week. Just outside it? Call us anyway — we take
            projects across the greater East Bay.
          </p>
        </div>

        <div className="mhf-area-grid">
          <div className="mhf-area-map" data-reveal>
            <iframe src="/service-area-map.html" title="Mugi's Hardwood Floors service area map" loading="lazy" />
          </div>
          <div className="mhf-area-side" data-reveal>
            <div className="mhf-area-primary">
              <p className="mhf-mono mhf-area-primary-label">Primary cities</p>
              <div className="mhf-area-chips">
                <span className="mhf-area-chip">Berkeley</span>
                <span className="mhf-area-chip">Oakland</span>
              </div>
            </div>
            <div className="mhf-area-also">
              <p className="mhf-mono mhf-area-also-label">Also serving</p>
              <ul className="mhf-area-list">
                {CITIES.map((c) => (
                  <li key={c}><span className="mhf-area-dot" />{c}</li>
                ))}
              </ul>
              <p className="mhf-area-note">…and surrounding East Bay communities.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
