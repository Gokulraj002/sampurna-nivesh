const RETURNS = [
  { label: 'Savings Account',    returns: '2.5–3.5%', color: '#dc3545' },
  { label: 'Fixed Deposit',      returns: '6–7%',     color: '#fd7e14' },
  { label: 'LIC / Endowment',    returns: '4–6%',     color: '#ffc107' },
  { label: 'Equity Mutual Fund', returns: '12–15%',   color: 'var(--green)' },
]

export default function IndiaGrowing() {
  return (
    <section style={{ padding: '80px 0', background: '#fff' }}>
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6 reveal-left">
            <span className="section-label">The Big Picture</span>
            <h2 className="section-heading mt-2">India Is Growing. Are Your Savings?</h2>
            <div className="section-divider section-divider-left mt-3"></div>
            <p className="mt-4" style={{ color: 'var(--text-muted)', lineHeight: 1.9 }}>
              India is one of the world's fastest growing economies. While the country's GDP grows at 6–8%,
              most traditional savings (FD, LIC, savings account) earn{' '}
              <strong style={{ color: 'var(--navy)' }}>below the inflation rate</strong>.
              That means your money is losing value every year in real terms.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9 }}>
              <strong style={{ color: 'var(--green)' }}>Mutual funds</strong>, especially equity funds,
              have historically delivered <strong>12–15% CAGR</strong> over the long term —
              far outpacing inflation and traditional options.
            </p>
            <div className="row g-3 mt-2">
              {RETURNS.map((r, i) => (
                <div key={i} className="col-6">
                  <div style={{ background: 'var(--light-bg)', borderRadius: 12, padding: '14px 16px' }}>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'Poppins,sans-serif', fontWeight: 600, marginBottom: 4 }}>{r.label}</div>
                    <div style={{ fontSize: '1.3rem', fontWeight: 800, color: r.color, fontFamily: 'Poppins,sans-serif' }}>{r.returns}</div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>avg. annual returns</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6 reveal-right">
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src="/images/promo-real-returns-inflation.jpeg" alt="Real Returns vs Inflation — Mutual Funds vs Traditional Savings" style={{ width: '100%', display: 'block' }} loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
