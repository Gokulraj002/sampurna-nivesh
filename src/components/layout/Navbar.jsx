import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { WA_NAVBAR } from '../../constants/whatsapp'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [navOpen, setNavOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeNav = () => setNavOpen(false)

  const links = [
    { to: '/',                label: 'Home'    },
    { to: '/about',           label: 'About Us' },
    { to: '/services',        label: 'Services' },
    { to: '/swp',             label: 'SWP'      },
    { to: '/why-mutual-funds',label: 'Why MF?'  },
    { to: '/contact',         label: 'Contact'  },
  ]

  return (
    <nav className={`navbar navbar-custom navbar-expand-lg w-100${scrolled ? ' scrolled' : ''}`}>
      <div className="container">
        <Link to="/" className="navbar-brand navbar-brand-logo text-decoration-none" onClick={closeNav}>
          <div className="logo-icon">SN</div>
          <div>
            <div className="logo-text-main">Sampurna Nivesh</div>
            <span className="logo-text-sub">Mutual Fund Distributor</span>
          </div>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setNavOpen(v => !v)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse${navOpen ? ' show' : ''}`}>
          <ul className="navbar-nav mx-auto gap-1">
            {links.map(({ to, label }) => (
              <li className="nav-item" key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                  onClick={closeNav}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="d-flex align-items-center gap-3 mt-2 mt-lg-0">
            <span className="arn-badge d-none d-lg-inline">ARN — 84306</span>
            <a
              href={WA_NAVBAR}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-custom text-decoration-none"
              style={{ padding: '10px 22px', fontSize: '0.85rem' }}
            >
              <i className="bi bi-whatsapp"></i>
              Free Consultation
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
