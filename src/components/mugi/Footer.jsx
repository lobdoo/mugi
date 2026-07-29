import logo from '../../assets/mugi-logo.png'
import { NAV_LINKS, SERVICE_OPTIONS } from '../../data'

export default function Footer() {
  return (
    <footer className="mhf-footer">
      <div className="mhf-wrap">
        <div className="mhf-footer-top">
          <div className="mhf-footer-brand">
            <img src={logo} alt="" />
            <p className="mhf-footer-brand-name">Mugi's Hardwood Floors</p>
            <p>New installation · Sand &amp; refinishing · Repairs. Commercial and residential, serving the East Bay for 10+ years.</p>
          </div>
          <div>
            <p className="mhf-mono mhf-footer-heading">Services</p>
            <ul className="mhf-footer-list">
              {SERVICE_OPTIONS.map((o) => (
                <li key={o}><a href="#services">{o}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mhf-mono mhf-footer-heading">Explore</p>
            <ul className="mhf-footer-list">
              {NAV_LINKS.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mhf-mono mhf-footer-heading">Get in touch</p>
            <ul className="mhf-footer-list">
              <li><a href="tel:+15103331190" className="mhf-footer-touch-phone">(510) 333-1190</a></li>
              <li><a href="mailto:mugishardwoodfloor@gmail.com" style={{ wordBreak: 'break-all' }}>mugishardwoodfloor@gmail.com</a></li>
              <li>Berkeley · Oakland · East Bay</li>
              <li style={{ color: '#6f7264' }}>Mon–Sat, 8am–6pm</li>
            </ul>
          </div>
        </div>
        <div className="mhf-mono mhf-footer-bottom">
          <span>© 2026 Mugi's Hardwood Floors</span>
          <span>License # — pending · Insured · Certifications —</span>
        </div>
      </div>
    </footer>
  )
}
