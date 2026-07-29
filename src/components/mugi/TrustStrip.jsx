import { TRUST } from '../../data'

export default function TrustStrip() {
  return (
    <div className="mhf-trust">
      <div className="mhf-wrap">
        {TRUST.map((t) => (
          <div key={t.small} className="mhf-trust-item">
            <span className="mhf-trust-big">{t.big}</span>
            <span className="mhf-mono mhf-trust-small">{t.small}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
