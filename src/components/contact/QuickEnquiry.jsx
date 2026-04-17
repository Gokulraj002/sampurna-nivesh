import { WA_SIP, WA_LUMPSUM, WA_RETIRE, WA_TAX, WA_REVIEW, WA_GENERAL } from '../../constants/whatsapp'

const TOPICS = [
  { emoji: '📅', title: 'Start a SIP',          desc: 'Begin a monthly SIP from ₹500',        href: WA_SIP,     delay: 1 },
  { emoji: '💰', title: 'Lumpsum Investment',    desc: 'Invest a one-time amount',              href: WA_LUMPSUM, delay: 2 },
  { emoji: '🏖️', title: 'Retirement Planning',  desc: 'Plan for a stress-free retirement',     href: WA_RETIRE,  delay: 3 },
  { emoji: '💸', title: 'Tax Saving (ELSS)',     desc: 'Save ₹46,800 in tax under 80C',         href: WA_TAX,     delay: 4 },
  { emoji: '📊', title: 'Portfolio Review',      desc: 'Review your existing investments',       href: WA_REVIEW,  delay: 5 },
  { emoji: '🤝', title: 'Free Consultation',     desc: 'No-obligation general discussion',       href: WA_GENERAL, delay: 6 },
]

export default function QuickEnquiry() {
  return (
    <section style={{ padding: '80px 0', background: 'var(--light-bg)' }}>
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">Quick Enquiry</span>
          <h2 className="section-heading">What Can We Help You With?</h2>
          <div className="section-divider"></div>
          <p className="section-desc mt-3">Click any topic to open a pre-filled WhatsApp message — we'll respond instantly.</p>
        </div>
        <div className="row g-3">
          {TOPICS.map((t, i) => (
            <div key={i} className={`col-6 col-md-4 col-lg-2 reveal delay-${t.delay}`}>
              <a href={t.href} target="_blank" rel="noopener noreferrer" className="text-decoration-none">
                <div
                  style={{
                    background: '#fff', borderRadius: 16, padding: '20px 14px', textAlign: 'center',
                    boxShadow: 'var(--shadow-sm)', border: '1px solid rgba(0,0,0,0.05)',
                    transition: 'all 0.3s ease', cursor: 'pointer', height: '100%',
                  }}
                  onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)' }}
                  onMouseOut={e =>  { e.currentTarget.style.transform = 'none';              e.currentTarget.style.boxShadow = 'var(--shadow-sm)' }}
                >
                  <div style={{ fontSize: '2rem', marginBottom: 10 }}>{t.emoji}</div>
                  <div style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, color: 'var(--navy)', fontSize: '0.82rem', marginBottom: 6 }}>{t.title}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{t.desc}</div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
