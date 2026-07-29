import PhotoTile from './PhotoTile'
import { HERO_PHOTO } from '../../data'

export default function Hero() {
  return (
    <section id="top" className="mhf-hero">
      <div className="mhf-hero-bg">
        <PhotoTile src={HERO_PHOTO} label="hero photo — wide shot of a finished white-oak floor in sunlight" />
      </div>
      <div className="mhf-hero-scrim" />
      <div className="mhf-hero-inner">
        <div data-reveal>
          <p className="mhf-mono mhf-hero-eyebrow">Hardwood specialists since 2013</p>
          <h1 className="mhf-hero-title">Floors worth<br />walking on.</h1>
          <p className="mhf-hero-body">
            Installation, sanding, refinishing and repairs for homes and businesses across Berkeley,
            Oakland and the East Bay — owner-operated, by the same hands from quote to final coat.
          </p>
          <div className="mhf-hero-ctas">
            <a href="#estimate" className="mhf-btn-primary">Get a Free Estimate</a>
            <a href="tel:+15103331190" className="mhf-btn-ghost">Call (510) 333-1190</a>
          </div>
        </div>
      </div>
    </section>
  )
}
