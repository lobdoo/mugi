import { useEffect, useRef, useState } from 'react'
import { REVIEWS } from '../../data'

export default function Reviews() {
  const [index, setIndex] = useState(0)
  const hovering = useRef(false)

  useEffect(() => {
    const id = setInterval(() => {
      if (!hovering.current) setIndex((i) => (i + 1) % REVIEWS.length)
    }, 7000)
    return () => clearInterval(id)
  }, [])

  const review = REVIEWS[index]

  return (
    <section
      id="reviews"
      className="mhf-section"
      onMouseEnter={() => { hovering.current = true }}
      onMouseLeave={() => { hovering.current = false }}
    >
      <div className="mhf-reviews-wrap">
        <p className="mhf-mono mhf-eyebrow" data-reveal>Customer reviews</p>
        <h2 className="mhf-h2" style={{ marginBottom: 'clamp(34px,5vh,54px)' }} data-reveal>4.9 out of 5 on Yelp.</h2>

        <div className="mhf-review-card" data-reveal>
          <div className="mhf-stars">★★★★★</div>
          <blockquote key={index} className="mhf-review-quote">“{review.quote}”</blockquote>
          <div className="mhf-review-attr">
            <span className="mhf-review-name">{review.name}</span>
            <span className="mhf-mono mhf-review-meta">{review.meta}</span>
          </div>
        </div>

        <div className="mhf-review-nav">
          <button
            type="button"
            className="mhf-review-arrow"
            aria-label="Previous review"
            onClick={() => setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)}
          >←</button>
          <div className="mhf-review-dots">
            {REVIEWS.map((r, i) => (
              <button
                key={r.name}
                type="button"
                aria-label="Review"
                className="mhf-review-dot"
                style={{ width: i === index ? 28 : 8, background: i === index ? '#6e7645' : '#d3cfbf' }}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className="mhf-review-arrow"
            aria-label="Next review"
            onClick={() => setIndex((i) => (i + 1) % REVIEWS.length)}
          >→</button>
        </div>
        <a
          href="https://www.yelp.com/biz/mugis-hardwood-floors-berkeley-2"
          target="_blank"
          rel="noopener noreferrer"
          className="mhf-mono mhf-yelp-link"
        >
          Read all 59 reviews on Yelp →
        </a>
      </div>
    </section>
  )
}
