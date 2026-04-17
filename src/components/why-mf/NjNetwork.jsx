const NJ_STATS = [
  { icon: 'bi-people-fill',        num: '44,94,350+',   label: 'Happy Investors Across India'  },
  { icon: 'bi-currency-rupee',     num: '₹2,61,238 Cr', label: 'Assets Under Management'       },
  { icon: 'bi-person-workspace',   num: '53,047',        label: 'Active MFD Partners'           },
  { icon: 'bi-geo-alt-fill',       num: '95.5%',         label: 'City Coverage Across India'    },
]

export default function NjNetwork() {
  return (
    <section style={{ padding: '80px 0', background: 'var(--navy-dark)' }}>
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label section-label-white">The Platform</span>
          <h2 className="section-heading section-heading-white">Backed by India's Largest MFD Network</h2>
          <div className="section-divider mt-3"></div>
        </div>
        <div className="row align-items-center gy-5">
          <div className="col-lg-6 reveal-left">
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src="/images/nj-wealth-network-stats.jpeg" alt="NJ Wealth Network — India's Largest Mutual Fund Distributor Stats" style={{ width: '100%', display: 'block' }} loading="lazy" />
            </div>
          </div>
          <div className="col-lg-6 reveal-right">
            <h3 style={{ color: '#fff', fontFamily: 'Poppins,sans-serif', fontWeight: 700, marginBottom: 24 }}>
              NJ Wealth — Trusted Since 1994
            </h3>
            <div className="d-flex flex-column gap-4">
              {NJ_STATS.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 14, background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <i className={`bi ${s.icon}`} style={{ color: 'var(--gold)', fontSize: '1.3rem' }}></i>
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 800, fontSize: '1.1rem', color: 'var(--gold)' }}>{s.num}</div>
                    <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem' }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)', marginTop: 24 }}>
              *Data as on 31/03/2026. Assets managed by various AMCs, mobilised by NJ.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
