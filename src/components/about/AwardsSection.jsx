const AWARDS = [
  {
    img: '/images/south-africa-carnival.jpg',
    alt: 'NJ Carnival South Africa Award — Chetan Ajitsingh Kachhava FY 2016-17',
    year: 'FY 2016–17',
    title: 'NJ Carnival South Africa Award',
    desc: 'Awarded the prestigious NJ Carnival trip to South Africa for outstanding performance as an NJ Wealth Partner. Recognised among India\'s top performing mutual fund distributors.',
    org: 'NJ Wealth × Reliance Mutual Fund',
    delay: 1,
  },
  {
    img: '/images/award-ceremony.jpg',
    alt: 'Chetan Ajitsingh Kachhava receiving Excellence in Investor Service award',
    year: 'Multi-Year',
    title: 'Excellence in Investor Service',
    desc: 'Recognised for consistent commitment to investor education, transparent financial guidance, and building long-term wealth for families across North Maharashtra.',
    org: 'NJ Wealth Network',
    delay: 2,
  },
  {
    img: '/images/framed-award-photo.jpeg',
    alt: 'Chetan Ajitsingh Kachhava — Award Ceremony Recognition',
    year: '25 Years',
    title: 'Trusted Financial Partner',
    desc: 'Over 25 years of sustained client trust with zero complaints, consistently growing AUM, and a loyal base of 500+ investors who have stayed with Sampurna Nivesh.',
    org: 'Client Recognition',
    delay: 3,
  },
]

export default function AwardsSection() {
  return (
    <section className="awards-section">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label section-label-gold">Recognition</span>
          <h2 className="section-heading">Awards &amp; Achievements</h2>
          <div className="section-divider"></div>
          <p className="section-desc mt-3">Excellence recognised by India's top financial institutions.</p>
        </div>
        <div className="row g-4 justify-content-center">
          {AWARDS.map((a, i) => (
            <div key={i} className={`col-md-4 reveal delay-${a.delay}`}>
              <div className="award-card">
                <img className="award-card-image" src={a.img} alt={a.alt} loading="lazy" />
                <div className="award-card-body">
                  <div className="award-year">{a.year}</div>
                  <h5>{a.title}</h5>
                  <p>{a.desc}</p>
                  <div className="mt-3 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', fontFamily: 'Poppins, sans-serif' }}>
                      {a.org}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
