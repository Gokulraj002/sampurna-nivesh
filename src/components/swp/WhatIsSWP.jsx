const FEATURES = [
  { icon: 'bi-cash-coin',       title: 'Regular Monthly Income', desc: 'Fixed withdrawal every month into your bank account.'          },
  { icon: 'bi-graph-up-arrow',  title: 'Corpus Keeps Growing',   desc: 'Remaining investment continues to earn returns.'               },
  { icon: 'bi-percent',         title: 'Tax Efficient',           desc: 'Only capital gains portion is taxed — not entire withdrawal.'  },
  { icon: 'bi-shield-check',    title: 'Fully Flexible',          desc: 'Change withdrawal amount or stop anytime — no penalties.'      },
]

export default function WhatIsSWP() {
  return (
    <section style={{ padding: '80px 0', background: '#fff' }}>
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6 reveal-left">
            <span className="section-label">What Is SWP?</span>
            <h2 className="section-heading mt-2">Your Retirement's Best Friend</h2>
            <div className="section-divider section-divider-left mt-3"></div>
            <p className="mt-4" style={{ color: 'var(--text-muted)', lineHeight: 1.9 }}>
              A <strong style={{ color: 'var(--navy)' }}>Systematic Withdrawal Plan (SWP)</strong> lets you invest
              a lumpsum in a mutual fund and withdraw a fixed amount every month — just like a pension.
              While you withdraw, your remaining corpus continues to grow, often outpacing your withdrawals.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9 }}>
              Unlike a fixed deposit that pays interest on principal only, an SWP in a hybrid mutual fund
              gives you <strong style={{ color: 'var(--green)' }}>capital appreciation + monthly cash flow + tax efficiency</strong> — all in one.
            </p>
            <div className="row g-3 mt-2">
              {FEATURES.map((f, i) => (
                <div key={i} className="col-6">
                  <div style={{ background: 'var(--light-bg)', borderRadius: 12, padding: '16px' }}>
                    <i className={`bi ${f.icon}`} style={{ color: 'var(--green)', fontSize: '1.3rem' }}></i>
                    <div style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, fontSize: '0.85rem', color: 'var(--navy)', marginTop: 6 }}>{f.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 3 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6 reveal-right">
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src="/images/promo-swp-monthly-expenses.jpeg" alt="SWP — Your Monthly Expenses Best Friend" style={{ width: '100%', display: 'block' }} loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
