const ROWS = [
  { feature: 'Monthly Income',       swp: '✅ Yes — flexible amount',           fd: '✅ Yes — fixed interest'             },
  { feature: 'Capital Appreciation', swp: '✅ Corpus grows over time',           fd: '❌ No growth on principal'            },
  { feature: 'Tax Efficiency',       swp: '✅ Only gains taxed',                 fd: '❌ Full interest taxable as income'   },
  { feature: 'Inflation Beating',    swp: '✅ 10–13% average returns',           fd: '❌ 6–7% — often below inflation'      },
  { feature: 'Flexibility',          swp: '✅ Change/stop anytime',              fd: '❌ Penalty on premature exit'          },
  { feature: 'Corpus Remaining',     swp: '✅ Can grow even after withdrawals',  fd: '❌ Same principal, depletes if withdrawn' },
]

export default function SwpVsFd() {
  return (
    <section style={{ padding: '80px 0', background: 'var(--navy-dark)' }}>
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label section-label-white">Comparison</span>
          <h2 className="section-heading section-heading-white">SWP vs Fixed Deposit</h2>
          <div className="section-divider mt-3"></div>
        </div>
        <div className="row g-0 justify-content-center reveal">
          <div className="col-lg-9">
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, overflow: 'hidden' }}>
              {ROWS.map((row, i) => (
                <div key={i} style={{
                  display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
                  padding: '16px 24px',
                  borderBottom: i < ROWS.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none',
                  background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent',
                }}>
                  <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', fontWeight: 600 }}>{row.feature}</div>
                  <div style={{ color: 'var(--green)', fontSize: '0.82rem' }}>{row.swp}</div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.82rem' }}>{row.fd}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
