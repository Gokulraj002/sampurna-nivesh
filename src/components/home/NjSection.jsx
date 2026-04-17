import { WA_INVEST, WA_CONSULT } from '../../constants/whatsapp'

export default function NjSection() {
  return (
    <section className="nj-section">
      <div className="container">
        <div className="row align-items-center gy-5">

          <div className="col-lg-5 reveal-left">
            <span className="section-label section-label-white">Our Platform</span>
            <h2 className="section-heading section-heading-white mt-2">
              Part of India's Largest Mutual Fund Network
            </h2>
            <div className="section-divider section-divider-left mt-3"></div>
            <p className="section-desc section-desc-white mt-4">
              As an NJ Wealth Partner, you get access to one of India's most trusted and
              technology-forward mutual fund platforms — giving you seamless account opening,
              tracking, and portfolio management.
            </p>
            <div className="mt-4 d-flex flex-wrap gap-3">
              <a href={WA_INVEST} target="_blank" rel="noopener noreferrer" className="btn-gold text-decoration-none">
                <i className="bi bi-box-arrow-in-right"></i>
                Open Your Account
              </a>
              <a href={WA_CONSULT} target="_blank" rel="noopener noreferrer" className="btn-outline-custom text-decoration-none">
                Know More
              </a>
            </div>
          </div>

          <div className="col-lg-7 reveal-right">
            <div className="nj-media-panel">
              <div className="nj-media-grid">
                <div className="nj-media-main">
                  <img src="/images/nj-wealth-stats.jpg" alt="NJ Wealth Network — India's Largest Mutual Fund Distributor Statistics" loading="lazy" />
                </div>
                <div className="nj-media-accent">
                  <img src="/images/nj-wealth-promo.jpg" alt="NJ Wealth — Stop Missing India's Growth, Start Investing" loading="lazy" />
                </div>
              </div>
              <p className="nj-media-caption">
                *Data as on 31/03/2026. Assets managed by various AMCs, Mobilised by NJ.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
