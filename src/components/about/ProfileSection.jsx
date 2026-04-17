import { WA_ABOUT } from '../../constants/whatsapp'

const BADGES = [
  { icon: 'bi-patch-check-fill', text: 'ARN No. 84306'          },
  { icon: 'bi-currency-rupee',   text: '₹55 Crore AUM Managed'  },
  { icon: 'bi-clock-history',    text: '25+ Years Experience'    },
  { icon: 'bi-trophy-fill',      text: 'NJ Wealth Partner'       },
  { icon: 'bi-telephone-fill',   text: '+91 98507 59430'         },
  { icon: 'bi-envelope-fill',    text: 'Chetanmfd99@gmail.com'   },
]

const HIGHLIGHTS = [
  'AMFI Registered — 100% Regulated & Transparent',
  "NJ Wealth Partner — Access to India's Largest MFD Network",
  '25 Years navigating bull & bear markets for clients',
  'Zero commission hidden charges — full transparency always',
  'Awarded NJ Carnival South Africa — FY 2016-17',
  'Serving Chalisgaon, Jalgaon, Dhule & Nashik',
]

export default function ProfileSection() {
  return (
    <section className="about-profile-section">
      <div className="container">
        <div className="row g-4 align-items-stretch">

          {/* Profile Card */}
          <div className="col-lg-4 reveal-left">
            <div className="profile-card">
              <div className="profile-photo-wrap">
                <img src="/images/award-ceremony.jpg" alt="Chetan Ajitsingh Kachhava receiving award" loading="lazy" />
              </div>
              <h3>Chetan Ajitsingh Kachhava</h3>
              <div className="designation">AMFI Registered Mutual Fund Distributor</div>
              <div className="mt-3">
                {BADGES.map((b, i) => (
                  <div className="profile-badge" key={i}>
                    <i className={`bi ${b.icon}`}></i>
                    <span>{b.text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <a href={WA_ABOUT} target="_blank" rel="noopener noreferrer" className="btn-primary-custom text-decoration-none w-100 justify-content-center">
                  <i className="bi bi-whatsapp"></i> Connect on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Bio Card */}
          <div className="col-lg-8 reveal-right">
            <div className="profile-bio-card">
              <span className="section-label">Who We Are</span>
              <h3 className="mt-2">Empowering North Maharashtra Through Financial Literacy</h3>
              <p>
                Chetan Ajitsingh Kachhava is a dedicated AMFI Registered Mutual Fund Distributor with over
                25 years of deep-rooted experience in the Indian financial markets. Based in Chalisgaon, he
                has been a trusted financial partner for hundreds of families across Jalgaon, Dhule, Nashik
                and surrounding areas of North Maharashtra.
              </p>
              <p>
                Operating under ARN 84306 and as a proud NJ Wealth Partner, Chetan ji brings institutional-level
                expertise to every individual investor. His approach is always goal-oriented, transparent, and
                built on a foundation of complete trust.
              </p>
              <p>
                With ₹55 Crore in Assets Under Management and 500+ happy investors, Sampurna Nivesh has grown
                from a small advisory practice to one of the most respected mutual fund distribution firms
                in North Maharashtra.
              </p>
              <div className="row g-3 mt-2">
                {HIGHLIGHTS.map((h, i) => (
                  <div key={i} className="col-md-6">
                    <div className="profile-highlight">
                      <i className="bi bi-check-circle-fill text-green"></i>
                      <span>{h}</span>
                    </div>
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
