import useReveal from '../hooks/useReveal'
import { WA_ABOUT } from '../constants/whatsapp'

import PageHero      from '../components/shared/PageHero'
import CtaBanner     from '../components/shared/CtaBanner'
import ProfileSection from '../components/about/ProfileSection'
import VisionMission from '../components/about/VisionMission'
import AwardsSection from '../components/about/AwardsSection'
import CitiesSection from '../components/about/CitiesSection'

export default function About() {
  useReveal()
  return (
    <>
      <PageHero
        bgImage="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80"
        breadcrumb="About Us"
        label="Our Story"
        heading="About Chetan Ajitsingh Kachhava"
        subText="25 years of trusted financial guidance — building wealth, one family at a time across North Maharashtra."
      />
      <ProfileSection />
      <VisionMission />
      <AwardsSection />
      <CitiesSection />
      <CtaBanner
        label="Ready to Invest?"
        heading="Let's Build Your Wealth Together"
        desc="Connect with Chetan ji for a free, no-obligation consultation today."
      >
        <a href={WA_ABOUT} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-decoration-none">
          <i className="bi bi-whatsapp"></i> Book Free Consultation
        </a>
      </CtaBanner>
    </>
  )
}
