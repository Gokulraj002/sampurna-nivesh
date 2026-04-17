import useReveal from '../hooks/useReveal'
import { WA_GENERAL } from '../constants/whatsapp'
import { PHONE_HREF } from '../constants/siteConfig'

import PageHero      from '../components/shared/PageHero'
import CtaBanner     from '../components/shared/CtaBanner'
import ContactCards  from '../components/contact/ContactCards'
import QuickEnquiry  from '../components/contact/QuickEnquiry'
import ProfileSection from '../components/contact/ProfileSection'
import CitiesServed  from '../components/contact/CitiesServed'

export default function Contact() {
  useReveal()
  return (
    <>
      <PageHero
        bgImage="/images/promo-akshaya-tritiya.jpeg"
        bgPosition="center top"
        breadcrumb="Contact Us"
        label="Get In Touch"
        heading="Contact Chetan ji"
        subText="Free consultation. No obligation. Just honest, expert advice from a 25-year mutual fund expert."
      />
      <ContactCards />
      <QuickEnquiry />
      <ProfileSection />
      <CitiesServed />
      <CtaBanner
        label="Free. Always."
        heading="Your First Consultation Is Always Free"
        desc="No sales pressure. No hidden charges. Just 25 years of honest financial wisdom — all yours."
      >
        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-decoration-none">
          <i className="bi bi-whatsapp"></i> WhatsApp Now
        </a>
        <a href={PHONE_HREF} className="btn-outline-custom text-decoration-none">
          <i className="bi bi-telephone-fill"></i> Call +91 98507 59430
        </a>
      </CtaBanner>
    </>
  )
}
