export default function VisionMission() {
  return (
    <section className="vm-section">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">Our Purpose</span>
          <h2 className="section-heading">Vision &amp; Mission</h2>
          <div className="section-divider"></div>
        </div>
        <div className="row g-4">
          <div className="col-md-6 reveal-left">
            <div className="vm-card vm-card-vision">
              <div className="vm-card-quote">"</div>
              <div className="vm-icon"><i className="bi bi-eye-fill"></i></div>
              <h4>Our Vision</h4>
              <p>
                "To be the most trusted financial bridge in North Maharashtra, empowering every household
                in Chalisgaon, Jalgaon, Dhule, and Nashik to achieve lifelong financial independence
                through disciplined investing and expert guidance."
              </p>
            </div>
          </div>
          <div className="col-md-6 reveal-right">
            <div className="vm-card vm-card-mission">
              <div className="vm-card-quote">"</div>
              <div className="vm-icon"><i className="bi bi-bullseye"></i></div>
              <h4>Our Mission</h4>
              <p>
                "Our mission is to simplify wealth creation for communities and investors by providing
                transparent, goal-oriented mutual fund solutions. Leveraging 25 years of market experience,
                we strive to protect and grow our clients' capital while fostering a culture of financial
                literacy and long-term prosperity."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
