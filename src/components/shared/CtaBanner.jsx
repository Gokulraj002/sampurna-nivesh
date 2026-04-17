export default function CtaBanner({ label, heading, desc, children }) {
  return (
    <section className="cta-banner">
      <div className="container text-center reveal">
        <span className="section-label section-label-white mb-3 d-inline-block">{label}</span>
        <h2>{heading}</h2>
        <p>{desc}</p>
        <div className="d-flex flex-wrap justify-content-center gap-3">
          {children}
        </div>
      </div>
    </section>
  )
}
