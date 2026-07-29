import { WHY } from '../../data'

export default function WhyChooseUs() {
  return (
    <section id="why" className="mhf-section mhf-section-alt">
      <div className="mhf-wrap">
        <div data-reveal style={{ maxWidth: 680, marginBottom: 'clamp(34px,5vh,56px)' }}>
          <p className="mhf-mono mhf-eyebrow">Why choose us</p>
          <h2 className="mhf-h2">No subcontractors. No surprises on the invoice.</h2>
        </div>
        <div className="mhf-why-grid">
          {WHY.map((w) => (
            <div key={w.num} className="mhf-why-item" data-reveal>
              <div className="mhf-mono mhf-why-num">{w.num}</div>
              <h3 className="mhf-why-title">{w.title}</h3>
              <p className="mhf-why-body">{w.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
