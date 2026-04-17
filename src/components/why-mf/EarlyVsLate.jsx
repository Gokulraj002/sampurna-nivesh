export default function EarlyVsLate() {
  return (
    <section style={{ padding: '80px 0', background: '#fff' }}>
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">Start Now</span>
          <h2 className="section-heading">Time Is Your Greatest Asset</h2>
          <div className="section-divider"></div>
          <p className="section-desc mt-3">Every year you delay costs you lakhs. Start today — however small.</p>
        </div>
        <div className="row g-4">
          <div className="col-md-6 reveal-left">
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src="/images/promo-early-vs-late-investor.jpeg" alt="Start Early vs Late Investor — Power of Compounding" style={{ width: '100%', display: 'block' }} loading="lazy" />
            </div>
          </div>
          <div className="col-md-6 reveal-right">
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src="/images/promo-financial-innings.jpeg" alt="Invest like a PRO — Financial Innings" style={{ width: '100%', display: 'block' }} loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
