const STEPS = [
  { num: '01', title: 'Structured Asset Allocation', desc: 'Right mix of equity & debt based on your goals and risk appetite.'              },
  { num: '02', title: 'Navigate Market Volatility',  desc: 'Stay calm during crashes — expert guidance prevents costly mistakes.'           },
  { num: '03', title: 'Track Returns vs Objectives', desc: 'Regular portfolio reviews to ensure you stay on track.'                        },
  { num: '04', title: 'Lifelong Guidance',            desc: "From first SIP to retirement income — we're with you every step."            },
]

export default function AdvantagesMfd() {
  return (
    <section style={{ padding: '80px 0', background: '#fff' }}>
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6 reveal-left">
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src="/images/promo-4-advantages-mfd-b.jpeg" alt="4 Advantages of investing with MFD Guidance" style={{ width: '100%', display: 'block' }} loading="lazy" />
            </div>
          </div>
          <div className="col-lg-6 reveal-right">
            <span className="section-label">Expert Guidance</span>
            <h2 className="section-heading mt-2">Why Invest Through a MFD?</h2>
            <div className="section-divider section-divider-left mt-3"></div>
            <p className="mt-4" style={{ color: 'var(--text-muted)', lineHeight: 1.9 }}>
              Investing through a registered Mutual Fund Distributor (MFD) like Chetan ji gives you
              personalised guidance that no app or algorithm can replicate.
            </p>
            <div className="mt-4 d-flex flex-column gap-3">
              {STEPS.map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, background: 'var(--navy)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    fontFamily: 'Poppins,sans-serif', fontWeight: 800, color: 'var(--gold)', fontSize: '0.8rem',
                  }}>{s.num}</div>
                  <div>
                    <div style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, color: 'var(--navy)', fontSize: '0.9rem' }}>{s.title}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 3 }}>{s.desc}</div>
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
