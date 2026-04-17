import { SERVICES } from './data'
import { WA_SERVICES } from '../../constants/whatsapp'

export default function ServicesGrid() {
  return (
    <section className="services-section">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">Investment Solutions</span>
          <h2 className="section-heading">Tailored for Every Financial Goal</h2>
          <div className="section-divider"></div>
          <p className="section-desc mt-3">
            From first-time investors to experienced ones — we have a solution that fits your goals, risk appetite, and timeline.
          </p>
        </div>
        <div className="row g-4">
          {SERVICES.map((s, i) => (
            <div key={i} className={`col-md-6 col-lg-4 reveal delay-${s.delay}`}>
              <div className="service-card">
                <span className="service-card-badge">{s.badge}</span>
                <div className="service-card-image-wrap">
                  <img className="service-card-image" src={s.img} alt={s.title} loading="lazy" />
                </div>
                <div className="service-card-body">
                  <div className="service-icon-wrap">
                    <span style={{ fontSize: '1.4rem' }}>{s.emoji}</span>
                  </div>
                  <h5>{s.title}</h5>
                  <p>{s.desc}</p>
                  <div className="service-for"><strong>For: </strong>{s.forWho}</div>
                  <a
                    href={`${WA_SERVICES}${encodeURIComponent(s.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="service-enquire text-decoration-none"
                  >
                    Enquire About This <i className="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
