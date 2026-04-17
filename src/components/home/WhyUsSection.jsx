const FEATURES = [
  { icon: 'bi-patch-check-fill', title: 'AMFI Registered & Regulated',   desc: 'Fully compliant with SEBI & AMFI guidelines. ARN 84306 — your investments are in safe, authorised hands.', delay: 1 },
  { icon: 'bi-graph-up-arrow',   title: '25+ Years Market Experience',   desc: 'Deep knowledge of Indian mutual fund markets through multiple market cycles since 1999.',                  delay: 2 },
  { icon: 'bi-trophy-fill',      title: 'NJ Wealth Network Partner',     desc: "Part of India's largest MFD network — access to 2,61,238 Cr+ AUM expertise and technology.",             delay: 3 },
  { icon: 'bi-eye-fill',         title: 'Zero Hidden Charges',           desc: 'Complete transparency in all transactions. What you see is what you get — no surprises, ever.',           delay: 4 },
  { icon: 'bi-geo-alt-fill',     title: 'Hyper-Local Expert',            desc: 'Deep roots in Chalisgaon, Jalgaon, Dhule & Nashik. We understand your community and financial culture.',  delay: 5 },
  { icon: 'bi-chat-heart-fill',  title: 'Free Lifelong Guidance',        desc: 'From first SIP to goal achievement — we stay by your side through every stage of your financial journey.',delay: 6 },
]

export default function WhyUsSection() {
  return (
    <section className="why-us-section">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">Why Choose Us</span>
          <h2 className="section-heading">Your Trust Is Our Foundation</h2>
          <div className="section-divider"></div>
          <p className="section-desc mt-3">
            We combine decades of experience with personalised service to help every family in North Maharashtra build lasting wealth.
          </p>
        </div>
        <div className="row g-4">
          {FEATURES.map((f, i) => (
            <div key={i} className={`col-md-6 col-lg-4 reveal delay-${f.delay}`}>
              <div className="feature-card">
                <div className="feature-icon"><i className={`bi ${f.icon}`}></i></div>
                <h5>{f.title}</h5>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
