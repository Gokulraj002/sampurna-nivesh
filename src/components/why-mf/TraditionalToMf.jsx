export default function TraditionalToMf() {
  return (
    <section style={{ padding: '80px 0', background: '#fff' }}>
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">Make the Switch</span>
          <h2 className="section-heading">Upgrade from Traditional to Mutual Funds</h2>
          <div className="section-divider"></div>
        </div>
        <div className="row g-4">
          <div className="col-md-6 reveal-left">
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src="/images/promo-traditional-to-mf.jpeg" alt="From Traditional Investments to Mutual Funds — Keep Moving, Keep Progressing" style={{ width: '100%', display: 'block' }} loading="lazy" />
            </div>
          </div>
          <div className="col-md-6 reveal-right">
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src="/images/promo-retire-happy-b.jpeg" alt="Retire from Financial Stress — Invest in Mutual Funds" style={{ width: '100%', display: 'block' }} loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
