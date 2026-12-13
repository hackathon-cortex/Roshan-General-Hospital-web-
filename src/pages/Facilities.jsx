<<<<<<< HEAD
import { Link } from 'react-router-dom'
import { AlertCircle, MapPin, Phone } from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
import HospitalIcon from '../components/HospitalIcon'
import { FacilityIllustration } from '../components/MedicalIllustration'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
=======
import { AlertCircle, MapPin, Phone } from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
import { FacilityIllustration } from '../components/MedicalIllustration'
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
import {
  DIAGNOSTIC_FACILITIES,
  FACILITIES_NOTICE,
  SURGICAL_AND_THERAPY_SERVICES,
} from '../data/facilities'
import { HOSPITAL_INFO } from '../data/hospital'

<<<<<<< HEAD
function FacilitiesHeroIllustration() {
  const preview = [
    { id: 'xray', label: 'X-ray' },
    { id: 'ecg', label: 'ECG' },
    { id: 'laboratory-services', label: 'Laboratory' },
    { id: 'central-oxygen', label: 'Central Oxygen' },
  ]

  return (
    <div className="rgh-hero-mosaic" role="img" aria-label="Diagnostic and clinical facility illustrations">
      {preview.map((item) => (
        <div key={item.id} className="rgh-hero-mosaic-tile">
          <FacilityIllustration id={item.id} />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  )
}

export default function Facilities() {
  return (
    <div>
      <PageHero
        title="Facilities & Medical Services"
        subtitle="Diagnostic imaging, cardiac ECG, pathology testing, respiratory care, and surgical support in Vatva."
        action={{
          label: 'Call reception',
          href: HOSPITAL_INFO.contact.mobileHref,
          icon: Phone,
        }}
        illustration={<FacilitiesHeroIllustration />}
        chips={['X-ray & Sonography', 'ECG & Lab', 'Central Oxygen']}
      />

      {/* Slim Confirmation Banner */}
      <div className="rgh-slim-banner" role="note" aria-label={FACILITIES_NOTICE.title}>
        <div className="rgh-container rgh-slim-banner-inner">
          <div className="rgh-slim-banner-text">
            <AlertCircle size={18} className="rgh-slim-banner-icon" aria-hidden="true" />
            <span>
              <strong>{FACILITIES_NOTICE.title}:</strong> {FACILITIES_NOTICE.message}
            </span>
          </div>
          <a href={HOSPITAL_INFO.contact.mobileHref} className="rgh-inline-link">
            <Phone size={15} aria-hidden="true" />
            <span>{HOSPITAL_INFO.contact.mobileDisplay}</span>
          </a>
        </div>
      </div>

      <div id="page-content">
        {/* Group 1: Diagnostic & Clinical Services (White band with soft tint blocks) */}
        <section className="rgh-band rgh-band--white" aria-label="Diagnostic and clinical services">
          <div className="rgh-container">
            <SectionHeader
              title="Diagnostic and clinical services"
              subtitle="Imaging, cardiac diagnostics, laboratory testing, and respiratory support — call to confirm active hours."
            />

            <div className="rgh-facility-grid">
              {DIAGNOSTIC_FACILITIES.map((facility) => {
                const tone = facility.tone === 'navy' ? 'blue' : facility.tone
                return (
                  <article key={facility.id} className={`rgh-facility-card rgh-tone-${tone}`}>
                    <span className="rgh-icon-circle" aria-hidden="true">
                      <HospitalIcon name={facility.iconName} size={26} />
                    </span>
                    <div>
                      <div
                        style={{
                          fontSize: '0.84rem',
                          fontWeight: 600,
                          color: 'var(--slate-500)',
                          marginBottom: 4,
                        }}
                      >
                        {facility.category}
                      </div>
                      <h3>{facility.name}</h3>
                    </div>
                    <p>{facility.description}</p>
                    <span className="rgh-status-chip">{facility.status}</span>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Group 2: Light Slate-100 Surgical & Therapy Services Panel with White Cards */}
        <FadeIn>
          <section className="rgh-surgical-band" aria-label="Surgical and therapy services">
            <div className="rgh-container">
              <SectionHeader
                title="Surgical and therapy services"
                subtitle="Planned surgical care and rehabilitation therapy coordinated with visiting specialists."
              />

              <div className="rgh-surgical-grid">
                {SURGICAL_AND_THERAPY_SERVICES.map((service) => {
                  const accent = service.accent === 'green' ? 'blue' : service.accent
                  return (
                    <article
                      key={service.id}
                      className={`rgh-surgical-card rgh-surgical-card--${accent}`}
                    >
                      <span className="rgh-surgical-icon" aria-hidden="true">
                        <HospitalIcon name={service.iconName} size={28} />
                      </span>
                      <div>
                        <h3>{service.name}</h3>
                        <p>{service.description}</p>
                        <span className="rgh-surgical-tag">{service.status}</span>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          </section>
        </FadeIn>

        {/* Visit & Confirmation CTA Band (White band) */}
        <FadeIn>
          <section className="rgh-band rgh-band--white" aria-label="Confirm facility availability">
            <div className="rgh-container">
              <SectionHeader
                title="Confirm facility availability before visiting"
                subtitle={`Call ${HOSPITAL_INFO.name} directly at ${HOSPITAL_INFO.contact.mobileDisplay} or ${HOSPITAL_INFO.contact.landlineDisplay}.`}
              />

              <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
                <Link to="/contact" className="rgh-btn rgh-btn--lg">
                  <span>Book appointment / Enquire</span>
                </Link>
                <a href={HOSPITAL_INFO.contact.mobileHref} className="rgh-btn rgh-btn--lg rgh-btn--outline">
                  <Phone size={18} aria-hidden="true" />
                  <span>Call reception</span>
                </a>
                <a
                  href={HOSPITAL_INFO.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rgh-btn rgh-btn--lg rgh-btn--outline"
                >
                  <MapPin size={18} aria-hidden="true" />
                  <span>{HOSPITAL_INFO.maps.label}</span>
                </a>
              </div>
            </div>
          </section>
        </FadeIn>
      </div>
    </div>
=======
export default function Facilities() {
  const highlights = [
    {
      title: 'Diagnostic Support',
      description: 'X-ray, Sonography, ECG, and Laboratory listings',
    },
    {
      title: 'Respiratory & Oxygen',
      description: 'Nebulizer and Central Oxygen listings',
    },
    {
      title: 'Surgical & Therapy',
      description: 'Historically advertised surgery & physiotherapy listings',
    },
    {
      title: 'Direct Confirmation',
      description: 'Confirm active availability with hospital reception',
    },
  ]

  return (
    <section className="section">
      {/* Editorial Header */}
      <div className="editorial-page-header">
        <span className="editorial-eyebrow">
          <span className="editorial-dot" aria-hidden="true" />
          {HOSPITAL_INFO.name}
        </span>
        <h1>Facilities &amp; Medical Services</h1>
        <p className="editorial-page-lead">
          Facilities and procedures referenced in historical hospital advertisements for{' '}
          {HOSPITAL_INFO.name}.
        </p>
      </div>

      <div className="notice-callout" role="note" aria-label={FACILITIES_NOTICE.title}>
        <AlertCircle size={20} aria-hidden="true" />
        <div>
          <strong>{FACILITIES_NOTICE.title}: </strong>
          <span>{FACILITIES_NOTICE.message}</span>
        </div>
      </div>

      {/* Summary Strip */}
      <FadeIn>
        <div className="highlights-strip" aria-label="Facilities overview summary" style={{ marginBottom: 48 }}>
          {highlights.map((item) => (
            <div key={item.title} className="highlights-strip-item">
              <h2 className="highlights-strip-title">
                <span className="editorial-dot" aria-hidden="true" />
                <span>{item.title}</span>
              </h2>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* Group 1: Diagnostic & Clinical Facilities */}
      <div className="facilities-spec-section">
        <h2 className="section-heading">Diagnostic &amp; Clinical Facilities</h2>
        <p className="facilities-section-intro">
          Core diagnostic testing, respiratory support, and oxygen infrastructure listed in
          historical hospital materials.
        </p>

        <div className="facilities-spec-list">
          {DIAGNOSTIC_FACILITIES.map((facility) => (
            <article key={facility.id} className="facility-spec-row">
              <FacilityIllustration id={facility.id} />
              <div>
                <div className="facility-spec-meta">{facility.category}</div>
                <h3>{facility.name}</h3>
                <p>{facility.description}</p>
                <div className="facility-spec-status">{facility.status}</div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Group 2: Advertised Surgical & Therapy Services */}
      <FadeIn>
        <section className="facilities-surgical-band" aria-label="Surgical and therapy listings">
          <h2 className="section-heading">Advertised Surgical &amp; Therapy Services</h2>
          <p className="facilities-section-intro" style={{ marginBottom: 0 }}>
            General surgical procedures and rehabilitation therapy referenced in historical
            advertisements. Availability depends on current specialist scheduling and hospital
            confirmation.
          </p>

          <div className="facilities-surgical-grid">
            {SURGICAL_AND_THERAPY_SERVICES.map((service) => (
              <article key={service.id} className="facility-surgical-item">
                <FacilityIllustration id={service.id} />
                <div style={{ flex: 1 }}>
                  <div className="facility-surgical-head">
                    <h3>{service.name}</h3>
                    <span className="doctor-tag-chip">{service.category}</span>
                  </div>
                  <p style={{ margin: '0 0 8px', fontSize: '0.94rem' }}>{service.description}</p>
                  <div className="facility-spec-status">{service.status}</div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Visit CTA */}
      <FadeIn>
        <div className="editorial-cta-band">
          <div>
            <h2>Confirm Facility Availability Before Visiting</h2>
            <p>
              Please call {HOSPITAL_INFO.name} directly at {HOSPITAL_INFO.contact.mobileDisplay} or{' '}
              {HOSPITAL_INFO.contact.landlineDisplay} to verify current facility availability.
            </p>
          </div>
          <div className="editorial-cta-actions">
            <a href={HOSPITAL_INFO.contact.mobileHref} className="btn">
              <Phone size={18} aria-hidden="true" />
              <span>Call Reception</span>
            </a>
            <a
              href={HOSPITAL_INFO.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <MapPin size={18} aria-hidden="true" />
              <span>{HOSPITAL_INFO.maps.label}</span>
            </a>
          </div>
        </div>
      </FadeIn>
    </section>
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
  )
}
