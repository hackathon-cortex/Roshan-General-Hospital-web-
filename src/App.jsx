import { Outlet, NavLink, useLocation } from 'react-router-dom'
import './App.css'
import { useState, useEffect } from 'react'
import { Cross, Mail, MapPin, Phone } from 'lucide-react'
import ScrollToTop from './components/ScrollToTop.jsx'
import Breadcrumbs from './components/Breadcrumbs.jsx'
import PageTransition from './components/PageTransition.jsx'
import CanonicalTag from './components/CanonicalTag.jsx'
import SEOMetaTags from './components/SEOMetaTags.jsx'
import { HOSPITAL_INFO, NAV_LINKS } from './data/hospital.js'
import { DEPARTMENTS } from './data/departments.js'

function App() {
  const { pathname } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  return (
    <div className={`app ${mobileOpen ? 'mobile-open' : ''}`}>
      <SEOMetaTags />
      <CanonicalTag />
      <ScrollToTop />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Header — Pure White / Ice Blue header with Deep Blue wordmark & navigation */}
      <header className="header" role="banner">
        <div className="header-content">
          <NavLink to="/" className="brand" aria-label={`${HOSPITAL_INFO.name} Home`}>
            <span className="brand-emblem" aria-hidden="true">
              <Cross size={21} />
            </span>
            <span className="brand-text-wrap">
              <span className="brand-text">{HOSPITAL_INFO.name}</span>
              <span className="brand-subtext">{HOSPITAL_INFO.locationShort}</span>
            </span>
          </NavLink>

          <nav className="nav" role="navigation" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const isContact = item.to === '/contact'
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => {
                    const active =
                      isActive || (item.to === '/departments' && pathname === '/services')
                    if (isContact) {
                      return active ? 'nav-contact-btn active' : 'nav-contact-btn'
                    }
                    return active ? 'active' : undefined
                  }}
                >
                  {item.label}
                </NavLink>
              )
            })}
          </nav>

          <button
            type="button"
            className="hamburger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? '✕ Close' : '☰ Menu'}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Menu */}
      {mobileOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <button
            type="button"
            className="mobile-menu-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              onClick={() => setMobileOpen(false)}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                isActive || (item.to === '/departments' && pathname === '/services')
                  ? 'active'
                  : undefined
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}

      {/* Main Content */}
      <main className="main" id="main-content" role="main">
        <Breadcrumbs />
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>

      {/* Mobile Quick Actions Bar */}
      <div className="quick-actions-bar" role="toolbar" aria-label="Quick actions">
        <a
          href={HOSPITAL_INFO.contact.mobileHref}
          className="quick-action-btn"
          aria-label="Call hospital mobile"
        >
          <Phone size={20} aria-hidden="true" />
          <span className="action-label">Call</span>
        </a>

        <a
          href={HOSPITAL_INFO.contact.emailHref}
          className="quick-action-btn"
          aria-label="Email hospital"
        >
          <Mail size={20} aria-hidden="true" />
          <span className="action-label">Email</span>
        </a>

        <NavLink to="/location" className="quick-action-btn" aria-label="Hospital location">
          <MapPin size={20} aria-hidden="true" />
          <span className="action-label">Location</span>
        </NavLink>

        <NavLink to="/contact" className="quick-action-btn" aria-label="Contact hospital page">
          <Cross size={20} aria-hidden="true" />
          <span className="action-label">Contact</span>
        </NavLink>
      </div>

      {/* Footer — Deep Blue background, White text, lighter blue subtle highlights */}
      <footer className="footer" role="contentinfo">
        <div className="footer-columns">
          <div className="footer-col">
            <h3>{HOSPITAL_INFO.name}</h3>
            <p>{HOSPITAL_INFO.footer.shortIntro}</p>
            <p>
              {HOSPITAL_INFO.address.full} PIN: {HOSPITAL_INFO.pinCode}.
            </p>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <div className="footer-nav-split">
              <ul className="footer-col-list">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <NavLink to={item.to}>{item.label}</NavLink>
                  </li>
                ))}
              </ul>
              <ul className="footer-col-list">
                {DEPARTMENTS.map((dept) => (
                  <li key={dept.id}>
                    <NavLink to={`/departments#${dept.slug}`}>{dept.name}</NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer-col">
            <h3>Direct Contact</h3>
            <ul className="footer-col-list">
              <li>
                <a href={HOSPITAL_INFO.contact.mobileHref}>
                  Mobile: {HOSPITAL_INFO.contact.mobileDisplay}
                </a>
              </li>
              <li>
                <a href={HOSPITAL_INFO.contact.landlineHref}>
                  Landline: {HOSPITAL_INFO.contact.landlineDisplay}
                </a>
              </li>
              <li>
                <a href={HOSPITAL_INFO.contact.emailHref}>{HOSPITAL_INFO.contact.email}</a>
              </li>
              <li>
                <a
                  href={HOSPITAL_INFO.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {HOSPITAL_INFO.maps.label} →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-main">
          <div>
            <div>
              © {new Date().getFullYear()} {HOSPITAL_INFO.footer.copyrightHolder}. All rights
              reserved.
            </div>
            <div className="footer-division-text">{HOSPITAL_INFO.locationFull}</div>
          </div>
          <div className="links">
            <NavLink to="/privacy-policy">Privacy Policy</NavLink>
            <NavLink to="/terms-and-conditions">Terms &amp; Conditions</NavLink>
            <NavLink to="/location">Find Us</NavLink>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
