const IMAGES = [
  { src: '/images/promo-swp-cashflow.jpeg',        alt: 'SWP — Manage Retirement with Regular Cash Flow',  side: 'reveal-left'  },
  { src: '/images/promo-swp-spend-earn.jpeg',       alt: 'SWP — Spend and Earn from Retirement Corpus',     side: 'reveal-right' },
  { src: '/images/promo-sip-holiday-dreams.jpeg',   alt: 'SIP hai na — Retire and fulfil your holiday wishlist', side: 'reveal-left'  },
  { src: '/images/promo-sip-retirement-corpus.jpeg',alt: 'Build Retirement Corpus with SIP',                 side: 'reveal-right' },
]

export default function SwpShowcase() {
  return (
    <section style={{ padding: '80px 0', background: '#fff' }}>
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">Why SWP Works</span>
          <h2 className="section-heading">Real Numbers. Real Freedom.</h2>
          <div className="section-divider"></div>
        </div>
        <div className="row g-4">
          {IMAGES.map((img, i) => (
            <div key={i} className={`col-md-6 ${img.side}`}>
              <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
                <img src={img.src} alt={img.alt} style={{ width: '100%', display: 'block' }} loading="lazy" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
