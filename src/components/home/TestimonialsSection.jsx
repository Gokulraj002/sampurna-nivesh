const TESTIMONIALS = [
  { name: 'Suresh Patil',     city: 'Chalisgaon', initials: 'SP', stars: 5, text: 'Chetan ji has been my financial advisor for over 10 years. His guidance has helped me grow my wealth steadily. I started with just ₹2,000 SIP and today my portfolio has grown significantly. Highly recommended!' },
  { name: 'Priya Mahajan',    city: 'Jalgaon',    initials: 'PM', stars: 5, text: "I was completely new to mutual funds. Chetan ji explained everything patiently and set up a plan perfectly suited to my goals. 3 years later, I'm seeing excellent returns on my child's education fund." },
  { name: 'Rajesh Sonawane', city: 'Nashik',     initials: 'RS', stars: 5, text: 'As an NJ Wealth partner, Chetan ji provides seamless service with a very transparent approach. He always keeps my best interest first and never pushes unnecessary products. A truly trustworthy advisor.' },
]

export default function TestimonialsSection() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">What Investors Say</span>
          <h2 className="section-heading">Trusted by Families Across North Maharashtra</h2>
          <div className="section-divider"></div>
        </div>
        <div className="row g-4">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className={`col-md-4 reveal delay-${i + 1}`}>
              <div className="testimonial-card">
                <div className="quote-icon">"</div>
                <div className="testimonial-stars">
                  {Array(t.stars).fill(0).map((_, j) => <i key={j} className="bi bi-star-fill"></i>)}
                </div>
                <p>{t.text}</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.initials}</div>
                  <div>
                    <p className="author-name">{t.name}</p>
                    <p className="author-city">
                      <i className="bi bi-geo-alt-fill text-green me-1" style={{ fontSize: '0.72rem' }}></i>
                      {t.city}
                    </p>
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
