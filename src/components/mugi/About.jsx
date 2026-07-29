import PhotoTile from './PhotoTile'
import { ABOUT_PHOTO, ABOUT_STATS, CREDENTIALS } from '../../data'

export default function About() {
  return (
    <section id="about" className="mhf-section">
      <div className="mhf-wrap mhf-about-grid">
        <div className="mhf-about-media" data-reveal>
          <div className="mhf-about-photo">
            <PhotoTile src={ABOUT_PHOTO} label="photo of Mugi at work — sanding a living-room floor" />
          </div>
          <div className="mhf-about-stats">
            {ABOUT_STATS.map((a) => (
              <div key={a.l} className="mhf-about-stat">
                <div className="mhf-about-stat-n">{a.n}</div>
                <div className="mhf-mono mhf-about-stat-l">{a.l}</div>
              </div>
            ))}
          </div>
          <div className="mhf-badges">
            {CREDENTIALS.map((c) => (
              <span key={c} className="mhf-mono mhf-badge">{c}</span>
            ))}
          </div>
        </div>

        <div className="mhf-about-copy" data-reveal>
          <p className="mhf-mono mhf-eyebrow">About us</p>
          <h2 className="mhf-h2" style={{ marginBottom: 22 }}>10+ years of East Bay floors, one pair of hands.</h2>
          <p>
            Mugi's Hardwood Floors is owner-operated. For more than a decade Mugi has installed, sanded and
            refinished hardwood in Berkeley bungalows, Oakland Victorians, Piedmont remodels and commercial
            spaces across the bay side — personally, job by job.
          </p>
          <p style={{ marginBottom: 30 }}>
            Jobs stay small on purpose. The person who quotes your floor is the person who finishes it, with a
            trusted helper on the bigger days — dust-contained sanding, clean edges, and finishes that hold up
            to real households.
          </p>
          <blockquote className="mhf-quote">
            “If a floor can be saved, I'd rather save it than sell you a new one.”
            <span className="mhf-mono mhf-quote-attr">Mugi · Owner</span>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
