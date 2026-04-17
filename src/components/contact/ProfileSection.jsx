import { WA_GENERAL } from '../../constants/whatsapp'

const BADGES = [
  { icon: 'bi-patch-check-fill', color: 'var(--green)', text: 'ARN No. 84306 — AMFI Registered MFD'              },
  { icon: 'bi-trophy-fill',      color: 'var(--gold)',  text: 'NJ Wealth Partner — NJ Carnival South Africa Award'},
  { icon: 'bi-currency-rupee',   color: 'var(--navy)',  text: '₹55 Crore+ AUM | 500+ Investors'                   },
  { icon: 'bi-geo-alt-fill',     color: '#f43f5e',      text: 'Serving Chalisgaon, Jalgaon, Dhule & Nashik'        },
  { icon: 'bi-phone-fill',       color: 'var(--green)', text: '+91 98507 59430'                                    },
  { icon: 'bi-envelope-fill',    color: 'var(--gold)',  text: 'Chetanmfd99@gmail.com'                              },
]

export default function ProfileSection() {
  return (
    <section style={{ padding: '80px 0', background: '#fff' }}>
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6 reveal-left">
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src="/images/promo-portfolio-review.jpeg" alt="Schedule your Mutual Fund Portfolio Review" style={{ width: '100%', display: 'block' }} loading="lazy" />
            </div>
          </div>
          <div className="col-lg-6 reveal-right">
            <span className="section-label">Meet Chetan ji</span>
            <h2 className="section-heading mt-2">Your Trusted Financial Partner</h2>
            <div className="section-divider section-divider-left mt-3"></div>
            <p className="mt-4" style={{ color: 'var(--text-muted)', lineHeight: 1.9 }}>
              Chetan Ajitsingh Kachhava has been guiding families across North Maharashtra for over
              <strong style={{ color: 'var(--navy)' }}> 25 years</strong>. He personally handles every
              investor's portfolio — no junior staff, no call centres. Just direct, honest advice.
            </p>
            <div className="mt-4 d-flex flex-column gap-3">
              {BADGES.map((b, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <i className={`bi ${b.icon}`} style={{ color: b.color, fontSize: '1rem', flexShrink: 0 }}></i>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{b.text}</span>
                </div>
              ))}
            </div>
            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="btn-primary-custom text-decoration-none mt-4 d-inline-flex">
              <i className="bi bi-whatsapp"></i> Connect on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
