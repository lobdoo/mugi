import PhotoTile from './PhotoTile'
import { SERVICES } from '../../data'

export default function Services() {
  return (
    <section id="services" className="mhf-section mhf-section-alt">
      <div className="mhf-wrap">
        <div className="mhf-section-head" data-reveal>
          <div className="mhf-section-head-max">
            <p className="mhf-mono mhf-eyebrow">What we do</p>
            <h2 className="mhf-h2">Six services, one standard of finish.</h2>
          </div>
          <a href="#estimate" className="mhf-link-arrow">Price my project →</a>
        </div>

        <div className="mhf-services-grid">
          {SERVICES.map((s) => (
            <article key={s.num} className="mhf-service-card">
              <div className="mhf-service-photo">
                <PhotoTile src={s.img} label={s.ph} />
              </div>
              <div className="mhf-service-body">
                <span className="mhf-mono mhf-service-num">{s.num}</span>
                <h3 className="mhf-service-title">{s.title}</h3>
                <p className="mhf-service-desc">{s.body}</p>
                <span className="mhf-mono mhf-service-tag">{s.tag}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
