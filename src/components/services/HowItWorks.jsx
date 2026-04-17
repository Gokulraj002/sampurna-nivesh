import { WA_START } from '../../constants/whatsapp'

const STEPS = [
  { num: '01', icon: 'bi-chat-dots-fill',        title: 'Free Consultation', desc: 'Connect via WhatsApp or call. Share your goals, income, and risk appetite. No obligation, no sales pitch — just honest advice.',          delay: 1 },
  { num: '02', icon: 'bi-clipboard2-check-fill', title: 'Personalised Plan', desc: 'We design a customised mutual fund strategy aligned to your specific goals, timeline, and risk tolerance.',                               delay: 2 },
  { num: '03', icon: 'bi-rocket-takeoff-fill',   title: 'Start Investing',   desc: 'Complete eKYC digitally and start your SIP or lumpsum investment within 24 hours. We handle all the paperwork.',                          delay: 3 },
]

export default function HowItWorks() {
  return (
    <section className="how-section">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">Simple Process</span>
          <h2 className="section-heading">How to Get Started</h2>
          <div className="section-divider"></div>
          <p className="section-desc mt-3">
            Start investing in 3 simple steps. No complex paperwork, no office visits required.
          </p>
        </div>
        <div className="row justify-content-center">
          {STEPS.map((s, i) => (
            <div key={i} className={`col-md-4 reveal delay-${s.delay}`}>
              <div className="step-card">
                {i < 2 && <div className="step-connector"></div>}
                <div className="step-number">{s.num}</div>
                <div style={{ fontSize: '2rem', marginBottom: 12, color: 'var(--navy)' }}>
                  <i className={`bi ${s.icon}`}></i>
                </div>
                <h5>{s.title}</h5>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-5 reveal">
          <a href={WA_START} target="_blank" rel="noopener noreferrer" className="btn-primary-custom text-decoration-none" style={{ fontSize: '1rem', padding: '16px 40px' }}>
            <i className="bi bi-whatsapp"></i>
            Start Your Investment Journey
          </a>
        </div>
      </div>
    </section>
  )
}
