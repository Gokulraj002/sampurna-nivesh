import { FAQS } from './data'

export default function FaqSection() {
  return (
    <section className="faq-section">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">Common Questions</span>
          <h2 className="section-heading">Frequently Asked Questions</h2>
          <div className="section-divider"></div>
          <p className="section-desc mt-3">Everything you need to know before you start investing.</p>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-9 reveal">
            <div className="accordion accordion-custom" id="faqAccordion">
              {FAQS.map((f, i) => (
                <div className="accordion-item" key={i}>
                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button${i !== 0 ? ' collapsed' : ''}`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#faq${i}`}
                      aria-expanded={i === 0}
                      aria-controls={`faq${i}`}
                    >
                      {f.q}
                    </button>
                  </h2>
                  <div
                    id={`faq${i}`}
                    className={`accordion-collapse collapse${i === 0 ? ' show' : ''}`}
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body">{f.a}</div>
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
