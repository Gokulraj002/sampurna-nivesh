const TRUST_BADGES = [
  { icon: 'bi-trophy-fill',  color: 'var(--gold)',  title: 'Top Performer',   sub: 'NJ Wealth Network'        },
  { icon: 'bi-shield-check', color: 'var(--green)', title: 'Zero Complaints', sub: '25+ Year Track Record'    },
]

export default function ImageShowcase() {
  return (
    <section className="image-showcase">
      <div className="container">
        <div className="showcase-grid reveal">
          <div className="showcase-image">
            <img
              src="/images/south-africa-carnival.jpg"
              alt="Chetan Ajitsingh Kachhava — NJ Carnival South Africa Award FY 2016-17"
              loading="lazy"
            />
            <div className="showcase-image-badge">
              <i className="bi bi-trophy-fill me-1" style={{ color: 'var(--gold)' }}></i>
              NJ Carnival South Africa — FY 2016-17
            </div>
          </div>

          <div className="showcase-content">
            <span className="section-label section-label-gold">Award-Winning Advisor</span>
            <h2 className="section-heading mt-2">
              Recognised Among India's Top Mutual Fund Distributors
            </h2>
            <div className="section-divider section-divider-left mt-3"></div>
            <p className="mt-4" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
              Chetan Ajitsingh Kachhava was honoured with the prestigious{' '}
              <strong style={{ color: 'var(--navy)' }}>NJ Carnival South Africa</strong> award for outstanding
              performance as an NJ Wealth Partner in FY 2016-17. This recognition from NJ Wealth &amp;
              Reliance Mutual Fund places him among India's top performing mutual fund distributors.
            </p>
            <div className="d-flex flex-wrap gap-3 mt-4">
              {TRUST_BADGES.map((b, i) => (
                <div key={i} style={{
                  background: 'var(--light-bg)', borderRadius: 12, padding: '14px 20px',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <i className={`bi ${b.icon}`} style={{ color: b.color, fontSize: '1.3rem' }}></i>
                  <div>
                    <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '0.9rem', color: 'var(--navy)' }}>{b.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
