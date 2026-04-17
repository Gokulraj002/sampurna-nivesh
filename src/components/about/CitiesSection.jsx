const CITIES = [
  { icon: 'bi-house-heart-fill', city: 'Chalisgaon', tagline: 'Our Home Base',   desc: 'Primary operations centre. Serving investors in Chalisgaon and surrounding taluka areas since day one.', delay: 1 },
  { icon: 'bi-buildings',        city: 'Jalgaon',    tagline: 'District Hub',    desc: 'Active investor base across Jalgaon city and district with growing SIP portfolio.',                           delay: 2 },
  { icon: 'bi-tree-fill',        city: 'Dhule',      tagline: 'Growing Market',  desc: 'Expanding presence in Dhule, serving families with customised investment strategies.',                        delay: 3 },
  { icon: 'bi-geo-alt-fill',     city: 'Nashik',     tagline: 'Metro Connect',   desc: 'Serving Nashik investors seeking trusted, personalised guidance beyond the big-city noise.',                  delay: 4 },
]

export default function CitiesSection() {
  return (
    <section className="cities-section">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">Where We Serve</span>
          <h2 className="section-heading">Rooted in North Maharashtra</h2>
          <div className="section-divider"></div>
          <p className="section-desc mt-3">Deep local presence and personalised service across 4 cities.</p>
        </div>
        <div className="row g-4 justify-content-center">
          {CITIES.map((c, i) => (
            <div key={i} className={`col-6 col-md-3 reveal delay-${c.delay}`}>
              <div className="city-card">
                <span className="city-icon">
                  <i className={`bi ${c.icon}`} style={{ color: 'var(--navy)' }}></i>
                </span>
                <h5>{c.city}</h5>
                <div style={{ fontSize: '0.72rem', color: 'var(--green)', fontFamily: 'Poppins, sans-serif', fontWeight: 600, letterSpacing: '0.5px', marginBottom: 8 }}>
                  {c.tagline}
                </div>
                <p>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
