import { AlertCircle, MapPin, Phone } from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
import { FacilityIllustration } from '../components/MedicalIllustration'
import {
  DIAGNOSTIC_FACILITIES,
  FACILITIES_NOTICE,
  SURGICAL_AND_THERAPY_SERVICES,
} from '../data/facilities'
import { HOSPITAL_INFO } from '../data/hospital'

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
  )
}
