import { WA_CONSULT } from '../../constants/whatsapp'

const GOALS = [
  { title: 'Retirement Planning',  desc: 'Build a corpus that gives you financial freedom in your golden years. Start early, retire rich.',                                        img: '/images/promo-retire-happy.jpeg',    delay: 1 },
  { title: 'Wealth Creation',      desc: 'Grow your money systematically through goal-based mutual fund portfolios designed for long-term growth.',                              img: '/images/promo-building-blocks.jpeg', delay: 2 },
  { title: "Child's Education",    desc: "Secure your child's academic future with disciplined SIPs that match education cost inflation.",                                      img: '/images/promo-begin-with-sip.jpeg',  delay: 3 },
  { title: 'Tax Saving (ELSS)',    desc: 'Save up to ₹46,800 in taxes under Section 80C while earning market-linked returns with only 3-year lock-in.',                       img: '/images/promo-tax-saving-80c.jpeg',  delay: 4 },
]

export default function GoalsSection() {
  return (
    <section className="goals-section">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">Investment Goals</span>
          <h2 className="section-heading">We Plan for Every Life Goal</h2>
          <div className="section-divider"></div>
          <p className="section-desc mt-3">
            Whether you're saving for retirement, your child's future, or building generational wealth — we have a tailored plan for you.
          </p>
        </div>
        <div className="row g-4">
          {GOALS.map((g, i) => (
            <div key={i} className={`col-sm-6 col-lg-3 reveal delay-${g.delay}`}>
              <div className="goal-card">
                <div className="goal-card-image-wrap">
                  <img className="goal-card-image" src={g.img} alt={g.title} loading="lazy" />
                </div>
                <div className="goal-card-body">
                  <h5>{g.title}</h5>
                  <p>{g.desc}</p>
                  <a href={WA_CONSULT} target="_blank" rel="noopener noreferrer" className="goal-link">
                    Plan This Goal <i className="bi bi-arrow-right"></i>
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
