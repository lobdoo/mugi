import { useState } from 'react'
import { CREDENTIALS, HOURS } from '../../data'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    e.target.reset()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="mhf-section">
      <div className="mhf-wrap">
        <div data-reveal style={{ maxWidth: 680, marginBottom: 'clamp(30px,5vh,50px)' }}>
          <p className="mhf-mono mhf-eyebrow">Contact</p>
          <h2 className="mhf-h2">Call Mugi directly — he's the one doing the work.</h2>
        </div>

        <div className="mhf-contact-grid">
          <div className="mhf-contact-info" data-reveal>
            <div className="mhf-contact-block">
              <span className="mhf-mono mhf-contact-label">Phone</span>
              <a href="tel:+15103331190" className="mhf-contact-phone">(510) 333-1190</a>
            </div>
            <div className="mhf-contact-block">
              <span className="mhf-mono mhf-contact-label">Email</span>
              <a href="mailto:mugishardwoodfloor@gmail.com" className="mhf-contact-email">mugishardwoodfloor@gmail.com</a>
            </div>
            <div className="mhf-hours">
              <span className="mhf-mono mhf-contact-label">Business hours</span>
              {HOURS.map((h) => (
                <div key={h.d} className="mhf-hours-row">
                  <span>{h.d}</span><span>{h.t}</span>
                </div>
              ))}
            </div>
            <div className="mhf-cred-list">
              <span className="mhf-mono mhf-contact-label">Credentials</span>
              {CREDENTIALS.map((c) => (
                <span key={c} className="mhf-mono mhf-cred-item">{c}</span>
              ))}
            </div>
          </div>

          <form className="mhf-contact-form" data-reveal onSubmit={submit}>
            <h3 style={{ fontSize: 19, fontWeight: 700, letterSpacing: '-.01em' }}>Send a message</h3>
            <input required name="cname" placeholder="Your name" />
            <input required name="cemail" type="email" placeholder="Email" />
            <input name="cphone" type="tel" placeholder="Phone (optional)" />
            <textarea required name="cmsg" rows="5" placeholder="How can we help?" />
            <button type="submit" className="mhf-contact-submit">
              {sent ? "Message sent — we'll be in touch ✓" : 'Send message'}
            </button>
          </form>

          <div className="mhf-contact-map" data-reveal>
            <iframe src="/service-area-map.html" title="Map of our service area" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  )
}
