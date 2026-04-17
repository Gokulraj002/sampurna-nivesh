import useReveal from '../hooks/useReveal'
import { WA_SWP } from '../constants/whatsapp'

import PageHero      from '../components/shared/PageHero'
import CtaBanner     from '../components/shared/CtaBanner'
import WhatIsSWP     from '../components/swp/WhatIsSWP'
import SwpCalculator from '../components/swp/SwpCalculator'
import SwpShowcase   from '../components/swp/SwpShowcase'
import SwpVsFd       from '../components/swp/SwpVsFd'

export default function SWP() {
  useReveal()
  return (
    <>
      <PageHero
        bgImage="/images/promo-sip-swp-relaxed-retirement.jpeg"
        bgPosition="center top"
        breadcrumb="SWP"
        label="Retirement Income"
        heading="Systematic Withdrawal Plan"
        subText="Grow your corpus and withdraw monthly — live your retirement with dignity and financial freedom."
      />
      <WhatIsSWP />
      <SwpCalculator />
      <SwpShowcase />
      <SwpVsFd />
      <CtaBanner
        label="Start Today"
        heading="Secure Your Retirement Income with SWP"
        desc="Talk to Chetan ji — free consultation. We'll design a personalised SWP plan based on your corpus and income needs."
      >
        <a href={WA_SWP} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-decoration-none">
          <i className="bi bi-whatsapp"></i> Book Free SWP Consultation
        </a>
      </CtaBanner>
    </>
  )
}
