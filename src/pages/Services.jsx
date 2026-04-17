import useReveal from '../hooks/useReveal'
import { PHONE_HREF } from '../constants/siteConfig'

import PageHero     from '../components/shared/PageHero'
import CtaBanner    from '../components/shared/CtaBanner'
import ServicesGrid from '../components/services/ServicesGrid'
import HowItWorks   from '../components/services/HowItWorks'
import WhyUsStrip   from '../components/services/WhyUsStrip'
import FaqSection   from '../components/services/FaqSection'

const WA_SERVICES_CTA = 'https://wa.me/919850759430?text=Hi%20Chetan%20ji%2C%20I%20want%20a%20free%20consultation%20on%20mutual%20funds.'

export default function Services() {
  useReveal()
  return (
    <>
      <PageHero
        bgImage="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1920&q=80"
        breadcrumb="Services"
        label="What We Offer"
        heading="Our Mutual Fund Services"
        subText="Goal-based investment solutions for every life stage — from your first SIP to a complete wealth strategy."
      />
      <ServicesGrid />
      <HowItWorks />
      <WhyUsStrip />
      <FaqSection />
      <CtaBanner
        label="No Obligation. No Fees."
        heading="Ready to Take Control of Your Financial Future?"
        desc="Book a free consultation with Chetan ji today. Your first step to financial freedom starts with one message."
      >
        <a href={WA_SERVICES_CTA} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-decoration-none">
          <i className="bi bi-whatsapp"></i> Chat on WhatsApp
        </a>
        <a href={PHONE_HREF} className="btn-outline-custom text-decoration-none">
          <i className="bi bi-telephone-fill"></i> Call +91 98507 59430
        </a>
      </CtaBanner>
    </>
  )
}
