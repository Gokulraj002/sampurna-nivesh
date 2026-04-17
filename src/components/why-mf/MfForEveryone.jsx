const POINTS = [
  { icon: 'bi-person-fill',     text: 'Start with just ₹500/month SIP'                     },
  { icon: 'bi-phone-fill',      text: 'Invest from home — 100% digital eKYC'              },
  { icon: 'bi-shield-check',    text: 'SEBI regulated — your money is safe'               },
  { icon: 'bi-clock-history',   text: 'No lock-in for most funds (except ELSS)'           },
  { icon: 'bi-graph-up-arrow',  text: 'Professional fund managers grow your money'        },
]

export default function MfForEveryone() {
  return (
    <section style={{ padding: '80px 0', background: 'var(--light-bg)' }}>
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6 order-lg-2 reveal-right">
            <span className="section-label">Accessible to All</span>
            <h2 className="section-heading mt-2">Mutual Funds Are For Everyone</h2>
            <div className="section-divider section-divider-left mt-3"></div>
            <p className="mt-4" style={{ color: 'var(--text-muted)', lineHeight: 1.9 }}>
              You don't need lakhs to start. With as little as{' '}
              <strong style={{ color: 'var(--green)' }}>₹500/month SIP</strong>,
              anyone — a farmer, a teacher, a shopkeeper — can build real wealth over time.
              The power of compounding doesn't discriminate.
            </p>
            <div className="mt-4 d-flex flex-column gap-3">
              {POINTS.map((p, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: 'rgba(91,138,114,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <i className={`bi ${p.icon}`} style={{ color: 'var(--green)', fontSize: '0.9rem' }}></i>
                  </div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{p.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6 order-lg-1 reveal-left">
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src="/images/promo-mf-for-everyone.jpeg" alt="Mutual Funds are for Everyone — Start with ₹500" style={{ width: '100%', display: 'block' }} loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
