const ITEMS = [
  { icon: 'bi-shield-check',         label: 'AMFI Registered',   sub: 'ARN 84306 — 100% Safe'            },
  { icon: 'bi-trophy-fill',           label: 'NJ Wealth Partner', sub: "India's Largest MFD Network"      },
  { icon: 'bi-clock-history',         label: '25+ Years',         sub: 'Market Experience'                },
  { icon: 'bi-hand-thumbs-up-fill',   label: 'Zero Charges',      sub: 'Free Consultation Always'         },
]

export default function WhyUsStrip() {
  return (
    <section style={{ background: 'var(--navy-dark)', padding: '48px 0' }}>
      <div className="container">
        <div className="row g-4 text-center">
          {ITEMS.map((w, i) => (
            <div key={i} className="col-6 col-md-3">
              <i className={`bi ${w.icon}`} style={{ fontSize: '1.6rem', color: 'var(--gold)', marginBottom: 8, display: 'block' }}></i>
              <div style={{ color: '#fff', fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '0.95rem' }}>{w.label}</div>
              <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.78rem' }}>{w.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
