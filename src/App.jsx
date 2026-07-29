import { useEffect } from 'react'
import './mugi.css'
import TopBar from './components/mugi/TopBar'
import Nav from './components/mugi/Nav'
import Hero from './components/mugi/Hero'
import TrustStrip from './components/mugi/TrustStrip'
import About from './components/mugi/About'
import Services from './components/mugi/Services'
import BeforeAfter from './components/mugi/BeforeAfter'
import Gallery from './components/mugi/Gallery'
import WhyChooseUs from './components/mugi/WhyChooseUs'
import Reviews from './components/mugi/Reviews'
import ServiceArea from './components/mugi/ServiceArea'
import Estimate from './components/mugi/Estimate'
import FAQ from './components/mugi/FAQ'
import Contact from './components/mugi/Contact'
import CTABand from './components/mugi/CTABand'
import Footer from './components/mugi/Footer'
import BackToTop from './components/mugi/BackToTop'

function useRevealOnScroll() {
  useEffect(() => {
    const timer = setTimeout(() => {
      const els = Array.from(document.querySelectorAll('[data-reveal]'))
      if (!els.length) return

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.remove('mhf-hidden')
              io.unobserve(entry.target)
            }
          })
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
      )

      els.forEach((el, i) => {
        el.style.transitionDelay = `${Math.min(i % 4, 3) * 0.07}s`
        const alreadyVisible = el.getBoundingClientRect().top < window.innerHeight * 0.9
        if (!alreadyVisible) {
          el.classList.add('mhf-hidden')
          io.observe(el)
        }
      })

      const fallback = setTimeout(() => els.forEach((el) => el.classList.remove('mhf-hidden')), 6000)
      return () => clearTimeout(fallback)
    }, 120)

    return () => clearTimeout(timer)
  }, [])
}

function App() {
  useRevealOnScroll()

  return (
    <div className="mhf">
      <TopBar />
      <Nav />
      <Hero />
      <TrustStrip />
      <About />
      <Services />
      <BeforeAfter />
      <Gallery />
      <WhyChooseUs />
      <Reviews />
      <ServiceArea />
      <Estimate />
      <FAQ />
      <Contact />
      <CTABand />
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
