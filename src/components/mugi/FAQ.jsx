import { useState } from 'react'
import { FAQS } from '../../data'

export default function FAQ() {
  const [open, setOpen] = useState(-1)

  return (
    <section id="faq" className="mhf-section mhf-section-alt">
      <div className="mhf-faq-wrap">
        <div data-reveal style={{ marginBottom: 'clamp(30px,5vh,50px)' }}>
          <p className="mhf-mono mhf-eyebrow">FAQ</p>
          <h2 className="mhf-h2">Questions we answer every week.</h2>
        </div>
        <div className="mhf-faq-list">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="mhf-faq-item">
                <button type="button" className="mhf-faq-q" onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span className="mhf-faq-q-text">{f.q}</span>
                  <span className={`mhf-faq-plus${isOpen ? ' open' : ''}`}>+</span>
                </button>
                <div className={`mhf-faq-panel${isOpen ? ' open' : ''}`}>
                  <p className="mhf-faq-a">{f.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
