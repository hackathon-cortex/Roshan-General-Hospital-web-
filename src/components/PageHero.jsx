import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck, MapPin, Phone } from 'lucide-react'
import Breadcrumbs from './Breadcrumbs'
import { HeroMedicalIllustration } from './MedicalIllustration'
import { HOSPITAL_INFO } from '../data/hospital'

/**
 * Shared two-column rounded light panel hero used across Home and all sub-pages.
 */
export default function PageHero({
  title,
  subtitle,
  badge = HOSPITAL_INFO.locationShort,
  primaryAction,
  action,
  illustration,
  chips = [],
  showBreadcrumbs = true,
  breadcrumb,
  ariaLabel,
}) {
  const renderPrimaryButton = () => {
    if (primaryAction?.href) {
      return (
        <a href={primaryAction.href} className="rgh-btn rgh-btn--lg">
          {primaryAction.icon ? (
            <primaryAction.icon size={18} aria-hidden="true" />
          ) : (
            <CalendarCheck size={18} aria-hidden="true" />
          )}
          <span>{primaryAction.label}</span>
        </a>
      )
    }

    return (
      <Link to={primaryAction?.to || '/contact'} className="rgh-btn rgh-btn--lg">
        {primaryAction?.icon ? (
          <primaryAction.icon size={18} aria-hidden="true" />
        ) : (
          <CalendarCheck size={18} aria-hidden="true" />
        )}
        <span>{primaryAction?.label || 'Book appointment'}</span>
      </Link>
    )
  }

  const renderSecondaryButton = () => {
    if (action?.to) {
      return (
        <Link to={action.to} className="rgh-btn rgh-btn--lg rgh-btn--outline">
          {action.icon && <action.icon size={18} aria-hidden="true" />}
          <span>{action.label}</span>
          {!action.icon && <ArrowRight size={18} aria-hidden="true" />}
        </Link>
      )
    }

    if (action?.href) {
      return (
        <a
          href={action.href}
          target={action.external ? '_blank' : undefined}
          rel={action.external ? 'noopener noreferrer' : undefined}
          className="rgh-btn rgh-btn--lg rgh-btn--outline"
        >
          {action.icon && <action.icon size={18} aria-hidden="true" />}
          <span>{action.label}</span>
          {!action.icon && <ArrowRight size={18} aria-hidden="true" />}
        </a>
      )
    }

    return (
      <a href={HOSPITAL_INFO.contact.mobileHref} className="rgh-btn rgh-btn--lg rgh-btn--outline">
        <Phone size={18} aria-hidden="true" />
        <span>Call reception</span>
      </a>
    )
  }

  return (
    <section
      className="rgh-hero-wrap"
      aria-label={ariaLabel || (typeof title === 'string' ? title : HOSPITAL_INFO.name)}
    >
      <div className="rgh-container">
        <div className="rgh-hero-panel">
          {/* Left Column */}
          <div className="rgh-hero-left">
            {showBreadcrumbs && (
              <div className="rgh-hero-breadcrumbs">
                {breadcrumb !== undefined ? breadcrumb : <Breadcrumbs />}
              </div>
            )}

            <div className="rgh-eyebrow">
              <span className="rgh-dot-marker" aria-hidden="true" />
              <span>{badge}</span>
            </div>

            <h1 className="rgh-hero-title">{title}</h1>
            {subtitle && <p className="rgh-hero-subtitle">{subtitle}</p>}

            <div className="rgh-hero-actions">
              {renderPrimaryButton()}
              {renderSecondaryButton()}
            </div>

            <div className="rgh-hero-meta">
              <span className="rgh-hero-meta-item">
                <Phone size={15} aria-hidden="true" />
                <a href={HOSPITAL_INFO.contact.mobileHref}>
                  {HOSPITAL_INFO.contact.mobileDisplay}
                </a>
              </span>
              <span className="rgh-hero-meta-item">
                <MapPin size={15} aria-hidden="true" />
                <span>
                  Silicon Avenue, {HOSPITAL_INFO.landmark}, Saiyedwadi, Vatva
                </span>
              </span>
            </div>
          </div>

          {/* Right Column: White Rounded Illustration Card + Floating Chips */}
          <div className="rgh-hero-right">
            <div className="rgh-hero-visual-card">
              {illustration || <HeroMedicalIllustration />}

              {chips.length > 0 && (
                <div className="rgh-hero-chips" aria-hidden="true">
                  {chips.slice(0, 3).map((chip, idx) => (
                    <div key={chip} className={`rgh-hero-chip rgh-hero-chip--${idx + 1}`}>
                      <span className="rgh-dot-marker" />
                      <span>{chip}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
