const PILLARS = [
  { icon: 'bi-arrow-repeat',         title: 'Consistency', desc: 'Never stop your SIP — even during market dips.'         },
  { icon: 'bi-hourglass-split',      title: 'Patience',    desc: 'Give your investments time to compound and grow.'       },
  { icon: 'bi-bar-chart-line-fill',  title: 'Discipline',  desc: 'Invest Income minus Savings = Expenses. Always.'        },
]

export default function WealthConsistency() {
  return (
    <section style={{ padding: '80px 0', background: 'var(--light-bg)' }}>
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-5 reveal-left">
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src="/images/promo-wealth-consistency.jpeg" alt="Consistency + Patience + Discipline = Wealth" style={{ width: '100%', display: 'block' }} loading="lazy" />
            </div>
          </div>
          <div className="col-lg-7 reveal-right">
            <span className="section-label">The Formula</span>
            <h2 className="section-heading mt-2">Consistency + Patience + Discipline = Wealth</h2>
            <div className="section-divider section-divider-left mt-3"></div>
            <p className="mt-4" style={{ color: 'var(--text-muted)', lineHeight: 1.9 }}>
              The secret to building wealth through mutual funds is not timing the market — it's
              <strong style={{ color: 'var(--navy)' }}> time in the market</strong>. Stay consistent with your SIP,
              be patient through market cycles, and maintain discipline to never stop during volatility.
            </p>
            <div className="row g-3 mt-3">
              {PILLARS.map((c, i) => (
                <div key={i} className="col-md-4">
                  <div style={{ background: '#fff', borderRadius: 14, padding: '20px 16px', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
                    <i className={`bi ${c.icon}`} style={{ color: 'var(--navy)', fontSize: '1.6rem' }}></i>
                    <div style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, color: 'var(--navy)', margin: '8px 0 4px', fontSize: '0.9rem' }}>{c.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{c.desc}</div>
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
