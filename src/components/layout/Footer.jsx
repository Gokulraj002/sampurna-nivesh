import { Link } from 'react-router-dom'
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, ARN, WA_HREF } from '../../constants/siteConfig'

export default function Footer() {
  return (
    <footer className="footer-main">
      <div className="container">
        <div className="row g-5">

          {/* Brand */}
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="logo-icon" style={{ flexShrink: 0 }}>SN</div>
              <div>
                <div className="footer-logo-text">Sampurna Nivesh</div>
                <div className="footer-tagline">Complete Investment Solutions</div>
              </div>
            </div>
            <p className="footer-about-text mt-3">
              Your trusted AMFI Registered Mutual Fund Distributor in North Maharashtra.
              Serving Chalisgaon, Jalgaon, Dhule &amp; Nashik with 25+ years of expert financial guidance.
            </p>
            <div className="footer-amfi">
              <i className="bi bi-patch-check-fill me-2"></i>
              AMFI Registered | ARN No. {ARN}
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="footer-heading">Quick Links</h6>
            <ul className="footer-links">
              <li><Link to="/"><i className="bi bi-chevron-right"></i>Home</Link></li>
              <li><Link to="/about"><i className="bi bi-chevron-right"></i>About Us</Link></li>
              <li><Link to="/services"><i className="bi bi-chevron-right"></i>Services</Link></li>
              <li><Link to="/swp"><i className="bi bi-chevron-right"></i>SWP Plan</Link></li>
              <li><Link to="/why-mutual-funds"><i className="bi bi-chevron-right"></i>Why Mutual Funds?</Link></li>
              <li><Link to="/contact"><i className="bi bi-chevron-right"></i>Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="footer-heading">Services</h6>
            <ul className="footer-links">
              <li><Link to="/services"><i className="bi bi-chevron-right"></i>SIP Investment</Link></li>
              <li><Link to="/services"><i className="bi bi-chevron-right"></i>Lumpsum</Link></li>
              <li><Link to="/services"><i className="bi bi-chevron-right"></i>Tax Saving (ELSS)</Link></li>
              <li><Link to="/swp"><i className="bi bi-chevron-right"></i>SWP Plan</Link></li>
              <li><Link to="/why-mutual-funds"><i className="bi bi-chevron-right"></i>Why Mutual Funds?</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-4 col-md-6">
            <h6 className="footer-heading">Get In Touch</h6>
            <div className="footer-contact-item">
              <i className="bi bi-telephone-fill"></i>
              <span>
                <a href={PHONE_HREF} style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>
                  {PHONE}
                </a>
              </span>
            </div>
            <div className="footer-contact-item">
              <i className="bi bi-envelope-fill"></i>
              <span>
                <a href={EMAIL_HREF} style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>
                  {EMAIL}
                </a>
              </span>
            </div>
            <div className="footer-contact-item">
              <i className="bi bi-geo-alt-fill"></i>
              <span>Chalisgaon, Jalgaon, Dhule &amp; Nashik<br />North Maharashtra</span>
            </div>
            <div className="footer-contact-item">
              <i className="bi bi-whatsapp" style={{ color: '#25D366' }}></i>
              <span>
                <a
                  href={WA_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#25D366', textDecoration: 'none', fontWeight: 600 }}
                >
                  Chat on WhatsApp
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom mt-4">
        <div className="container">
          <p className="footer-disclaimer mb-0">
            <strong style={{ color: 'rgba(255,255,255,0.5)' }}>ARN No. {ARN}</strong> |
            AMFI Registered Mutual Fund Distributor |{' '}
            NJ Wealth Partner | Sampurnanivesh.com
            <br />
            <em>Mutual fund investments are subject to market risks. Please read all scheme-related documents carefully before investing.
            Past performance is not indicative of future results.</em>
          </p>
        </div>
      </div>
    </footer>
  )
}
