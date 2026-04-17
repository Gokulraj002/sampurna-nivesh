import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'
import { WA_CONSULT } from '../constants/whatsapp'

import HeroSection        from '../components/home/HeroSection'
import StatsBar           from '../components/home/StatsBar'
import ImageShowcase      from '../components/home/ImageShowcase'
import WhyUsSection       from '../components/home/WhyUsSection'
import GoalsSection       from '../components/home/GoalsSection'
import NjSection          from '../components/home/NjSection'
import TestimonialsSection from '../components/home/TestimonialsSection'
import InsightsGallery    from '../components/home/InsightsGallery'
import TrustStrip         from '../components/home/TrustStrip'
import CtaBanner          from '../components/shared/CtaBanner'

export default function Home() {
  useReveal()
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ImageShowcase />
      <WhyUsSection />
      <GoalsSection />
      <NjSection />
      <TestimonialsSection />
      <InsightsGallery />
      <TrustStrip />
      <CtaBanner
        label="Take The First Step"
        heading="Start Your Investment Journey Today"
        desc="Free consultation. No obligation. Just honest advice from a 25-year expert who understands your community."
      >
        <a href={WA_CONSULT} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-decoration-none">
          <i className="bi bi-whatsapp"></i> Chat on WhatsApp
        </a>
        <Link to="/services" className="btn-outline-custom text-decoration-none">
          <i className="bi bi-grid-fill"></i> Explore Services
        </Link>
      </CtaBanner>
    </>
  )
}
