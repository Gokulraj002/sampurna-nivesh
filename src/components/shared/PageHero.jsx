import { Link } from 'react-router-dom'

export default function PageHero({ bgImage, bgPosition = 'center', breadcrumb, label, labelClass = 'section-label-white', heading, subText }) {
  return (
    <section className="page-hero">
      <div
        className="page-hero-bg"
        style={{ backgroundImage: `url('${bgImage}')`, backgroundPosition: bgPosition }}
      />
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="breadcrumb-custom">
          <Link to="/" className="item">Home</Link>
          <span className="sep">/</span>
          <span className="item active">{breadcrumb}</span>
        </div>
        <span className={`section-label ${labelClass}`}>{label}</span>
        <h1 className="mt-2">{heading}</h1>
        {subText && <p className="mt-2" style={{ maxWidth: 560 }}>{subText}</p>}
      </div>
    </section>
  )
}
