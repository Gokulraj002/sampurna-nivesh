const CITIES = [
  { city: 'Chalisgaon', icon: 'bi-house-heart-fill', tag: 'Head Office',    delay: 1 },
  { city: 'Jalgaon',    icon: 'bi-buildings',         tag: 'District Hub',   delay: 2 },
  { city: 'Dhule',      icon: 'bi-tree-fill',          tag: 'Active Office',  delay: 3 },
  { city: 'Nashik',     icon: 'bi-geo-alt-fill',       tag: 'Metro Connect',  delay: 4 },
]

export default function CitiesServed() {
  return (
    <section style={{ padding: '80px 0', background: 'var(--navy-dark)' }}>
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label section-label-white">Service Area</span>
          <h2 className="section-heading section-heading-white">We Come to You</h2>
          <div className="section-divider mt-3"></div>
          <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 500, margin: '16px auto 0' }}>
            We serve investors across North Maharashtra. All processes are 100% digital — start from anywhere.
          </p>
        </div>
        <div className="row g-4 justify-content-center">
          {CITIES.map((c, i) => (
            <div key={i} className={`col-6 col-md-3 reveal delay-${c.delay}`}>
              <div style={{
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 16, padding: '28px 20px', textAlign: 'center',
              }}>
                <i className={`bi ${c.icon}`} style={{ color: 'var(--gold)', fontSize: '1.8rem', marginBottom: 12, display: 'block' }}></i>
                <h5 style={{ color: '#fff', fontFamily: 'Poppins,sans-serif', marginBottom: 6 }}>{c.city}</h5>
                <div style={{ fontSize: '0.72rem', color: 'var(--green)', fontFamily: 'Poppins,sans-serif', fontWeight: 600, letterSpacing: 0.5 }}>{c.tag}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-5 reveal">
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
            <i className="bi bi-phone-fill me-2" style={{ color: 'var(--green)' }}></i>
            All KYC and investments can be done 100% online. No office visit needed.
          </p>
        </div>
      </div>
    </section>
  )
}
