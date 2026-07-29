import { useState } from 'react'
import { ESTIMATE_STEPS, SERVICE_OPTIONS } from '../../data'

export default function Estimate() {
  const [sent, setSent] = useState(false)
  const [files, setFiles] = useState([])

  const onFiles = (e) => {
    const added = Array.from(e.target.files || []).map((f) => ({ name: f.name, url: URL.createObjectURL(f) }))
    setFiles((prev) => [...prev, ...added])
    e.target.value = ''
  }
  const removeFile = (i) => setFiles((prev) => prev.filter((_, j) => j !== i))

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }
  const reset = () => {
    setSent(false)
    setFiles([])
  }

  return (
    <section id="estimate" className="mhf-section">
      <div className="mhf-wrap mhf-estimate-grid">
        <div data-reveal>
          <p className="mhf-mono mhf-eyebrow">Free estimate</p>
          <h2 className="mhf-h2" style={{ marginBottom: 20 }}>Send photos, get a real number.</h2>
          <p className="mhf-lede" style={{ marginBottom: 30 }}>
            No two floors need the same work. Add a few photos of the rooms — corners, transitions, any damage —
            and we can quote much more accurately, often before we ever visit.
          </p>
          <ul className="mhf-estimate-list">
            {ESTIMATE_STEPS.map((s) => (
              <li key={s.n}>
                <span className="mhf-mono mhf-estimate-list-n">{s.n}</span>
                <span className="mhf-estimate-list-t">{s.t}</span>
              </li>
            ))}
          </ul>
        </div>

        <form className="mhf-form" data-reveal onSubmit={submit}>
          {sent ? (
            <div className="mhf-sent">
              <div className="mhf-sent-check">✓</div>
              <h3>Request received.</h3>
              <p>
                We'll call you back within one business day at the number you gave us. For anything urgent:{' '}
                <a href="tel:+15103331190">(510) 333-1190</a>.
              </p>
              <button type="button" className="mhf-btn-outline" onClick={reset}>Send another</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h3>Request your estimate</h3>
              <div className="mhf-row-2">
                <label className="mhf-field">
                  <span className="mhf-mono mhf-field-label">Name *</span>
                  <input required name="name" placeholder="Jane Doe" />
                </label>
                <label className="mhf-field">
                  <span className="mhf-mono mhf-field-label">Phone *</span>
                  <input required name="phone" type="tel" placeholder="(510) 555-0134" />
                </label>
              </div>
              <div className="mhf-row-2">
                <label className="mhf-field">
                  <span className="mhf-mono mhf-field-label">Email *</span>
                  <input required name="email" type="email" placeholder="you@email.com" />
                </label>
                <label className="mhf-field">
                  <span className="mhf-mono mhf-field-label">Service needed *</span>
                  <select required name="service" defaultValue="">
                    <option value="">Choose one…</option>
                    {SERVICE_OPTIONS.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="mhf-field">
                <span className="mhf-mono mhf-field-label">Project address</span>
                <input name="address" placeholder="Street, city, ZIP" />
              </label>
              <label className="mhf-field">
                <span className="mhf-mono mhf-field-label">Project description</span>
                <textarea name="description" rows="4" placeholder="Rooms, approximate square footage, wood type if you know it, timeline…" />
              </label>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="mhf-mono mhf-field-label">Floor photos — add as many as you like</span>
                <label className="mhf-dropzone">
                  <input type="file" accept="image/*" multiple onChange={onFiles} style={{ display: 'none' }} />
                  <span className="mhf-dropzone-title">Upload photos</span>
                  <span className="mhf-dropzone-sub">Drag files here or click to browse · JPG, PNG, HEIC</span>
                </label>
                {files.length > 0 && (
                  <>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 2 }}>
                      {files.map((f, i) => (
                        <span key={f.url} className="mhf-file-thumb">
                          <img src={f.url} alt={f.name} />
                          <button type="button" className="mhf-file-remove" aria-label="Remove photo" onClick={() => removeFile(i)}>×</button>
                        </span>
                      ))}
                    </div>
                    <span className="mhf-mono" style={{ fontSize: 11, color: '#8a8d7a' }}>
                      {files.length}{files.length === 1 ? ' photo attached' : ' photos attached'}
                    </span>
                  </>
                )}
              </div>

              <button type="submit" className="mhf-submit">Send my free estimate request</button>
              <p className="mhf-form-fine">We reply within 3 business days. Your details are never shared.</p>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
