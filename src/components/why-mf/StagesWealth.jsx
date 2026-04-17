const STAGES = [
  { stage: 'Stability', icon: 'bi-shield-fill', color: '#3b82f6', desc: 'Build emergency corpus & start SIPs for steady investing.'       },
  { stage: 'Security',  icon: 'bi-lock-fill',   color: 'var(--green)', desc: 'Diversify across equity & debt to reduce volatility.'       },
  { stage: 'Strategy',  icon: 'bi-bullseye',    color: 'var(--gold)', desc: 'Review, rebalance, and top-up SIPs as income grows.'        },
  { stage: 'Freedom',   icon: 'bi-star-fill',   color: '#f43f5e', desc: 'Let compounding work. Use SWP for retirement cash flow.'       },
]

export default function StagesWealth() {
  return (
    <section style={{ padding: '80px 0', background: 'var(--light-bg)' }}>
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6 order-lg-2 reveal-right">
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src="/images/promo-4-stages-wealth-b.jpeg" alt="4 Stages of Wealth — Stability, Security, Strategy, Freedom" style={{ width: '100%', display: 'block' }} loading="lazy" />
            </div>
          </div>
          <div className="col-lg-6 order-lg-1 reveal-left">
            <span className="section-label">The Journey</span>
            <h2 className="section-heading mt-2">4 Stages of Building Wealth</h2>
            <div className="section-divider section-divider-left mt-3"></div>
            <p className="mt-4" style={{ color: 'var(--text-muted)', lineHeight: 1.9 }}>
              Wealth building is a journey, not a destination. No matter where you are today,
              we help you move through all 4 stages systematically.
            </p>
            <div className="row g-3 mt-3">
              {STAGES.map((s, i) => (
                <div key={i} className="col-6">
                  <div style={{ background: '#fff', borderRadius: 14, padding: '16px', boxShadow: 'var(--shadow-sm)' }}>
                    <i className={`bi ${s.icon}`} style={{ color: s.color, fontSize: '1.2rem' }}></i>
                    <div style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, color: 'var(--navy)', fontSize: '0.88rem', margin: '6px 0 4px' }}>{s.stage}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{s.desc}</div>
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
