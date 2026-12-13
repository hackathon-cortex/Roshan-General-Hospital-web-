import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AlertCircle, ChevronDown, ChevronUp, MapPin, Phone } from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
import { DepartmentIllustration } from '../components/MedicalIllustration'
import { DEPARTMENTS, DEPARTMENTS_NOTICE } from '../data/departments'
import { HOSPITAL_INFO } from '../data/hospital'

export default function Services() {
  const { hash } = useLocation()
  const [expandedSlug, setExpandedSlug] = useState(null)

  useEffect(() => {
    if (!hash) return
    const slug = hash.replace('#', '')
    const found = DEPARTMENTS.find((d) => d.slug === slug)
    if (found) {
      setExpandedSlug(found.slug)
      setTimeout(() => {
        const el = document.getElementById(found.slug)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 150)
    }
  }, [hash])

  const highlights = [
    {
      title: 'General Consultations',
      description: 'Primary evaluation and medical consultation guidance',
    },
    {
      title: 'Listed Specialities',
      description: 'Six historically documented department areas',
    },
    {
      title: 'Schedule Verification',
      description: 'Confirm consultant availability directly with reception',
    },
    {
      title: 'Accessible Location',
      description: 'Situated in Saiyedwadi, Vatva, Ahmedabad',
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
        <h1>Departments &amp; Specialities</h1>
        <p className="editorial-page-lead">
          Historically documented medical departments and specialities associated with{' '}
          {HOSPITAL_INFO.name} in Vatva, Ahmedabad.
        </p>
      </div>

      {/* Verification Notice */}
      <div className="notice-callout" role="note" aria-label={DEPARTMENTS_NOTICE.title}>
        <AlertCircle size={20} aria-hidden="true" />
        <div>
          <strong>{DEPARTMENTS_NOTICE.title}: </strong>
          <span>{DEPARTMENTS_NOTICE.message}</span>
        </div>
      </div>

      {/* Highlights Strip */}
      <FadeIn>
        <div className="highlights-strip" aria-label="Departments summary highlights" style={{ marginBottom: 48 }}>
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

      {/* Distinctive Alternating Two-Column Department Layout */}
      <div>
        <h2 className="section-heading">Medical Departments</h2>

        <div className="dept-directory-grid">
          {DEPARTMENTS.map((dept) => {
            const isExpanded = expandedSlug === dept.slug
            const detailId = `dept-detail-${dept.slug}`

            return (
              <article key={dept.id} id={dept.slug} className="dept-entry">
                <div>
                  <div className="dept-entry-header">
                    <DepartmentIllustration id={dept.id} />
                    <div>
                      <h3 className="dept-entry-title">{dept.name}</h3>
                      <span className="dept-entry-status">{dept.verificationStatus}</span>
                    </div>
                  </div>

                  <p className="dept-entry-desc">{dept.shortDescription}</p>
                </div>

                <div>
                  <button
                    type="button"
                    className="dept-expand-btn"
                    aria-expanded={isExpanded}
                    aria-controls={detailId}
                    onClick={() => setExpandedSlug((prev) => (prev === dept.slug ? null : dept.slug))}
                  >
                    <span>{isExpanded ? 'Hide Details' : 'Learn More'}</span>
                    {isExpanded ? (
                      <ChevronUp size={17} aria-hidden="true" />
                    ) : (
                      <ChevronDown size={17} aria-hidden="true" />
                    )}
                  </button>

                  {isExpanded && (
                    <div id={detailId} className="dept-expand-panel">
                      <p>{dept.overviewDetails}</p>
                      <p style={{ fontSize: '0.88rem', fontStyle: 'italic' }}>{dept.sourceNote}</p>
                      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '12px' }}>
                        <a href={HOSPITAL_INFO.contact.mobileHref} className="btn" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                          Call to Confirm
                        </a>
                        <Link to="/contact" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                          Enquire
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Institutional CTA Band */}
      <FadeIn>
        <section className="editorial-cta-band" aria-label="Confirm specialist availability">
          <div>
            <h2>Confirm Specialist Availability</h2>
            <p>
              Please contact {HOSPITAL_INFO.name} directly to verify current specialist schedules
              and consultation timings before visiting.
            </p>
          </div>
          <div className="editorial-cta-actions">
            <a href={HOSPITAL_INFO.contact.mobileHref} className="btn">
              <Phone size={18} aria-hidden="true" />
              <span>{HOSPITAL_INFO.contact.mobileDisplay}</span>
            </a>
            <Link to="/contact" className="btn btn-secondary">
              <MapPin size={18} aria-hidden="true" />
              <span>Contact &amp; Directions</span>
            </Link>
          </div>
        </section>
      </FadeIn>
    </section>
  )
}
