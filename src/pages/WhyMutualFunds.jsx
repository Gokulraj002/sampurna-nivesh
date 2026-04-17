import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal'
import { WA_MF } from '../constants/whatsapp'

import PageHero          from '../components/shared/PageHero'
import CtaBanner         from '../components/shared/CtaBanner'
import IndiaGrowing      from '../components/why-mf/IndiaGrowing'
import MfForEveryone     from '../components/why-mf/MfForEveryone'
import AdvantagesMfd     from '../components/why-mf/AdvantagesMfd'
import StagesWealth      from '../components/why-mf/StagesWealth'
import NjNetwork         from '../components/why-mf/NjNetwork'
import EarlyVsLate       from '../components/why-mf/EarlyVsLate'
import WealthConsistency from '../components/why-mf/WealthConsistency'
import TraditionalToMf   from '../components/why-mf/TraditionalToMf'

export default function WhyMutualFunds() {
  useReveal()
  return (
    <>
      <PageHero
        bgImage="/images/nj-stop-missing-growth.jpeg"
        bgPosition="center top"
        breadcrumb="Why Mutual Funds"
        label="Invest Smarter"
        heading="Why Mutual Funds?"
        subText="Stop missing India's growth story. Here's why mutual funds are the smartest investment for every Indian household."
      />
      <IndiaGrowing />
      <MfForEveryone />
      <AdvantagesMfd />
      <StagesWealth />
      <NjNetwork />
      <EarlyVsLate />
      <WealthConsistency />
      <TraditionalToMf />
      <CtaBanner
        label="Take Action Today"
        heading="Stop Missing India's Growth — Start Investing Now"
        desc="Connect with Chetan ji for a free, zero-obligation consultation. Your first SIP can start within 24 hours."
      >
        <a href={WA_MF} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-decoration-none">
          <i className="bi bi-whatsapp"></i> Chat on WhatsApp
        </a>
        <Link to="/services" className="btn-outline-custom text-decoration-none">
          <i className="bi bi-grid-fill"></i> View All Services
        </Link>
      </CtaBanner>
    </>
  )
}
