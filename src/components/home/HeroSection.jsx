import { Link } from 'react-router-dom'
import { WA_CONSULT, WA_INVEST } from '../../constants/whatsapp'

const CRED_STATS = [
  { num: '₹55 Cr+', lbl: 'AUM Managed',      icon: 'bi-currency-rupee' },
  { num: '25+',     lbl: 'Years Experience',  icon: 'bi-clock-history'  },
  { num: '500+',    lbl: 'Happy Investors',   icon: 'bi-people-fill'    },
  { num: '4',       lbl: 'Cities Covered',    icon: 'bi-geo-alt-fill'   },
]

const CRED_BADGES = [
  { icon: 'bi-shield-check', text: 'SEBI Regulated'  },
  { icon: 'bi-trophy-fill',  text: 'NJ Wealth Partner'},
  { icon: 'bi-star-fill',    text: 'Award Winner'    },
]

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-bg-image"></div>
      <div className="hero-overlay"></div>
      <div className="hero-bg-pattern"></div>
      <div className="hero-floating-shape hero-shape-1"></div>
      <div className="hero-floating-shape hero-shape-2"></div>

      <div className="container hero-content py-5 py-lg-0">
        <div className="row align-items-center gy-5" style={{ minHeight: '100vh', paddingTop: 80 }}>

          {/* Left — copy */}
          <div className="col-lg-6">
            <div className="hero-badge">
              <span className="dot"></span>
              AMFI Registered Mutual Fund Distributor
            </div>
            <h1 className="hero-heading">
              <span className="accent">Sampurna Nivesh</span><br />
              Your Complete Investment Partner
            </h1>
            <p className="hero-sub mt-3">
              Trusted Financial Guidance in North Maharashtra Since 1999
            </p>
            <div className="hero-meta">
              <span className="hero-meta-item"><i className="bi bi-award-fill"></i> ARN 84306</span>
              <span className="hero-meta-item"><i className="bi bi-calendar-check"></i> 25+ Years Experience</span>
              <span className="hero-meta-item"><i className="bi bi-shield-check"></i> NJ Wealth Partner</span>
              <span className="hero-meta-item"><i className="bi bi-geo-alt-fill"></i> North Maharashtra</span>
            </div>
            <div className="hero-cta">
              <a href={WA_INVEST} target="_blank" rel="noopener noreferrer" className="btn-primary-custom">
                <i className="bi bi-graph-up-arrow"></i>
                Start Investing Today
              </a>
              <a href={WA_CONSULT} target="_blank" rel="noopener noreferrer" className="btn-outline-custom">
                <i className="bi bi-calendar2-check"></i>
                Book Free Consultation
              </a>
            </div>

            <div className="d-flex flex-wrap gap-3 align-items-center">
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Part of
              </span>
              <div style={{
                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: 8, padding: '6px 14px', color: '#fff',
                fontSize: '0.82rem', fontFamily: 'Poppins, sans-serif', fontWeight: 600,
              }}>
                NJ Wealth Network — India's Largest MFD
              </div>
            </div>
          </div>

          {/* Right — credential card */}
          <div className="col-lg-6">
            <div className="hero-cred-card">
              <div className="hero-cred-profile">
                <div className="hero-cred-photo">
                  <img src="/images/award-ceremony.jpg" alt="Chetan Ajitsingh Kachhava — Award" />
                </div>
                <div className="hero-cred-info">
                  <div className="hero-cred-name">Chetan Ajitsingh Kachhava</div>
                  <div className="hero-cred-role">AMFI Registered MFD</div>
                  <div className="hero-cred-arn">
                    <i className="bi bi-patch-check-fill"></i> ARN — 84306
                  </div>
                </div>
              </div>
              <div className="hero-cred-divider"></div>
              <div className="hero-cred-grid">
                {CRED_STATS.map((s, i) => (
                  <div key={i} className="hero-cred-stat">
                    <i className={`bi ${s.icon} hero-cred-stat-icon`}></i>
                    <span className="hero-cred-num">{s.num}</span>
                    <span className="hero-cred-lbl">{s.lbl}</span>
                  </div>
                ))}
              </div>
              <div className="hero-cred-badges">
                {CRED_BADGES.map((b, i) => (
                  <div key={i} className="hero-cred-badge">
                    <i className={`bi ${b.icon}`}></i><span>{b.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
