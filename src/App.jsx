<<<<<<< HEAD
import { Outlet, NavLink, Link, useLocation } from 'react-router-dom'
import './App.css'
import { useState, useEffect } from 'react'
import { CalendarCheck, Cross, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import ScrollToTop from './components/ScrollToTop.jsx'
=======
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import './App.css'
import { useState, useEffect } from 'react'
import { Cross, Mail, MapPin, Phone } from 'lucide-react'
import ScrollToTop from './components/ScrollToTop.jsx'
import Breadcrumbs from './components/Breadcrumbs.jsx'
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
import PageTransition from './components/PageTransition.jsx'
import CanonicalTag from './components/CanonicalTag.jsx'
import SEOMetaTags from './components/SEOMetaTags.jsx'
import { HOSPITAL_INFO, NAV_LINKS } from './data/hospital.js'
import { DEPARTMENTS } from './data/departments.js'

<<<<<<< HEAD
const WHATSAPP_URL =
  'https://wa.me/919426007281?text=' +
  encodeURIComponent(
    'Hello Roshan General Hospital, I would like to enquire about doctor timings / an appointment.'
  )

=======
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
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
<<<<<<< HEAD
    <div className={`app rgh-app ${mobileOpen ? 'mobile-open' : ''}`}>
=======
    <div className={`app ${mobileOpen ? 'mobile-open' : ''}`}>
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
      <SEOMetaTags />
      <CanonicalTag />
      <ScrollToTop />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

<<<<<<< HEAD
      {/* Light Slate-100 Top Bar + White Sticky Header */}
      <div className="rgh-sticky-shell">
        <div className="rgh-topbar" role="region" aria-label="Hospital reception contact bar">
          <div className="rgh-topbar-inner">
            <div className="rgh-topbar-left">
              <span className="rgh-dot-marker" aria-hidden="true" />
              <span>Reception &amp; emergency desk — {HOSPITAL_INFO.locationShort}</span>
            </div>
            <div className="rgh-topbar-right">
              <a href={HOSPITAL_INFO.contact.mobileHref} className="rgh-topbar-link">
                <Phone size={14} aria-hidden="true" />
                <span>{HOSPITAL_INFO.contact.mobileDisplay}</span>
              </a>
              <a href={HOSPITAL_INFO.contact.landlineHref} className="rgh-topbar-link">
                <Phone size={14} aria-hidden="true" />
                <span>Landline: {HOSPITAL_INFO.contact.landlineDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <header className="header" role="banner">
          <div className="header-content">
            <NavLink to="/" className="brand" aria-label={`${HOSPITAL_INFO.name} Home`}>
              <span className="brand-emblem" aria-hidden="true">
                <Cross size={20} />
              </span>
              <span className="brand-text-wrap">
                <span className="brand-text">{HOSPITAL_INFO.name}</span>
                <span className="brand-subtext">{HOSPITAL_INFO.locationShort}</span>
              </span>
            </NavLink>

            <nav className="nav" role="navigation" aria-label="Primary navigation">
              {NAV_LINKS.map((item) => {
                const isBookCta = item.to === '/contact'
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => {
                      const active =
                        isActive || (item.to === '/departments' && pathname === '/services')
                      if (isBookCta) {
                        return active
                          ? 'nav-contact-btn rgh-nav-cta active'
                          : 'nav-contact-btn rgh-nav-cta'
                      }
                      return active ? 'active' : undefined
                    }}
                  >
                    {isBookCta ? 'Book appointment' : item.label}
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
      </div>
=======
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
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510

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
<<<<<<< HEAD
          {NAV_LINKS.map((item) => {
            const isBookCta = item.to === '/contact'
            return (
              <NavLink
                key={item.to}
                onClick={() => setMobileOpen(false)}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => {
                  const active =
                    isActive || (item.to === '/departments' && pathname === '/services')
                  if (isBookCta) {
                    return active
                      ? 'nav-contact-btn rgh-nav-cta active'
                      : 'nav-contact-btn rgh-nav-cta'
                  }
                  return active ? 'active' : undefined
                }}
              >
                {isBookCta ? 'Book appointment' : item.label}
              </NavLink>
            )
          })}
=======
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
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
        </div>
      )}

      {/* Main Content */}
      <main className="main" id="main-content" role="main">
<<<<<<< HEAD
=======
        <Breadcrumbs />
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>

<<<<<<< HEAD
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="rgh-floating-whatsapp"
        aria-label="Chat with hospital reception on WhatsApp"
      >
        <MessageCircle size={19} aria-hidden="true" />
        <span>WhatsApp reception</span>
      </a>

      {/* Mobile Quick Actions Bar (preserved) */}
=======
      {/* Mobile Quick Actions Bar */}
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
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

<<<<<<< HEAD
        <NavLink
          to="/contact"
          className="quick-action-btn"
          aria-label="Book appointment or contact"
        >
=======
        <NavLink to="/contact" className="quick-action-btn" aria-label="Contact hospital page">
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
          <Cross size={20} aria-hidden="true" />
          <span className="action-label">Contact</span>
        </NavLink>
      </div>

<<<<<<< HEAD
      {/* Light Reception CTA Strip Above Footer */}
      <section className="rgh-footer-cta" aria-label="Hospital reception call to action">
        <div className="rgh-container">
          <div className="rgh-footer-cta-panel">
            <div>
              <h2>Need to confirm consultation timings?</h2>
              <p>
                Call reception or send an enquiry to confirm daily OPD hours and specialist
                availability.
              </p>
            </div>
            <div className="rgh-footer-cta-actions">
              <Link to="/contact" className="rgh-btn">
                <CalendarCheck size={18} aria-hidden="true" />
                <span>Book appointment</span>
              </Link>
              <a href={HOSPITAL_INFO.contact.mobileHref} className="rgh-btn rgh-btn--outline">
                <Phone size={18} aria-hidden="true" />
                <span>Call {HOSPITAL_INFO.contact.mobileDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Charcoal Slate-800 Footer */}
=======
      {/* Footer — Deep Blue background, White text, lighter blue subtle highlights */}
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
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
<<<<<<< HEAD
            <h3>Direct contact</h3>
=======
            <h3>Direct Contact</h3>
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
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
