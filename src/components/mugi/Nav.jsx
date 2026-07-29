import { useEffect, useState } from 'react'
import logo from '../../assets/mugi-logo.png'
import { DESKTOP_NAV_LINKS, NAV_LINKS } from '../../data'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [wide, setWide] = useState(typeof window !== 'undefined' ? window.innerWidth >= 1000 : true)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 90)
    const onResize = () => {
      const isWide = window.innerWidth >= 1000
      setWide(isWide)
      if (isWide) setMenuOpen(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    onResize()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`mhf-header${scrolled ? ' scrolled' : ''}`}>
      <nav className="mhf-nav">
        <a href="#top" className="mhf-brand">
          <img src={logo} alt="Mugi's Hardwood Floors" />
          <span className="mhf-brand-text">
            <span className="mhf-brand-name">Mugi's Hardwood Floors</span>
            <span className="mhf-mono mhf-brand-sub">Est. 2013 · Commercial &amp; Residential</span>
          </span>
        </a>

        {wide ? (
          <div className="mhf-nav-links">
            {DESKTOP_NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
            <a href="#estimate" className="mhf-btn-estimate">Free Estimate</a>
          </div>
        ) : (
          <button className="mhf-burger" aria-label="Menu" onClick={() => setMenuOpen((v) => !v)}>
            <span /><span /><span />
          </button>
        )}
      </nav>

      {!wide && menuOpen && (
        <div className="mhf-mobile-menu">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="mhf-mobile-link" onClick={closeMenu}>{l.label}</a>
          ))}
          <a href="#estimate" className="mhf-btn-estimate" onClick={closeMenu}>Get a Free Estimate</a>
          <a href="tel:+15103331190" className="mhf-mobile-call" onClick={closeMenu}>Call (510) 333-1190</a>
        </div>
      )}
    </header>
  )
}
