import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AlertCircle, ChevronDown, ChevronUp, MapPin, Phone } from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
<<<<<<< HEAD
import HospitalIcon from '../components/HospitalIcon'
import { DepartmentIllustration } from '../components/MedicalIllustration'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import { DEPARTMENTS, DEPARTMENTS_NOTICE } from '../data/departments'
import { HOSPITAL_INFO } from '../data/hospital'

const FILTER_CATEGORIES = ['All', 'Medical', 'Surgical', 'Women and Child']

const DEPT_TONE_MAP = {
  'general-medicine': 'blue',
  orthopaedics: 'amber',
  'general-surgery': 'rose',
  gynaecology: 'violet',
  paediatrics: 'teal',
  neurology: 'ice',
}

function DepartmentsHeroIllustration() {
  const previewDepts = DEPARTMENTS.slice(0, 4)
  return (
    <div className="rgh-hero-mosaic" role="img" aria-label="Hospital medical department illustrations">
      {previewDepts.map((dept) => (
        <div key={dept.id} className="rgh-hero-mosaic-tile">
          <DepartmentIllustration id={dept.id} />
          <span>{dept.name}</span>
        </div>
      ))}
    </div>
  )
}

export default function Services() {
  const { hash } = useLocation()
  const [expandedSlug, setExpandedSlug] = useState(null)
  const [activeFilter, setActiveFilter] = useState('All')
=======
import { DepartmentIllustration } from '../components/MedicalIllustration'
import { DEPARTMENTS, DEPARTMENTS_NOTICE } from '../data/departments'
import { HOSPITAL_INFO } from '../data/hospital'

export default function Services() {
  const { hash } = useLocation()
  const [expandedSlug, setExpandedSlug] = useState(null)
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510

  useEffect(() => {
    if (!hash) return
    const slug = hash.replace('#', '')
    const found = DEPARTMENTS.find((d) => d.slug === slug)
    if (found) {
<<<<<<< HEAD
      setActiveFilter('All')
=======
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
      setExpandedSlug(found.slug)
      setTimeout(() => {
        const el = document.getElementById(found.slug)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 150)
    }
  }, [hash])

<<<<<<< HEAD
  const filteredDepartments =
    activeFilter === 'All'
      ? DEPARTMENTS
      : DEPARTMENTS.filter((dept) => dept.category === activeFilter)

  return (
    <div>
      <PageHero
        title="Departments & Specialities"
        subtitle="Six medical and surgical care areas serving individuals and families in Vatva, Ahmedabad."
        action={{
          label: 'Call reception',
          href: HOSPITAL_INFO.contact.mobileHref,
          icon: Phone,
        }}
        illustration={<DepartmentsHeroIllustration />}
        chips={['General Medicine', 'Paediatrics', 'General Surgery']}
      />

      {/* Slim Confirmation Banner — Shown Once */}
      <div className="rgh-slim-banner" role="note" aria-label={DEPARTMENTS_NOTICE.title}>
        <div className="rgh-container rgh-slim-banner-inner">
          <div className="rgh-slim-banner-text">
            <AlertCircle size={18} className="rgh-slim-banner-icon" aria-hidden="true" />
            <span>
              <strong>Please confirm availability:</strong> {DEPARTMENTS_NOTICE.message}
            </span>
          </div>
          <a href={HOSPITAL_INFO.contact.mobileHref} className="rgh-inline-link">
            <Phone size={15} aria-hidden="true" />
            <span>{HOSPITAL_INFO.contact.mobileDisplay}</span>
          </a>
        </div>
      </div>

      <div id="page-content">
        <section className="rgh-band rgh-band--slate" aria-label="Medical departments">
          <div className="rgh-container">
            <SectionHeader
              title="Medical departments"
              subtitle="Filter by care category or select Learn more to view consultation guidance."
            />

            {/* Filter Row */}
            <div
              className="rgh-filter-row"
              role="tablist"
              aria-label="Filter departments by category"
            >
              {FILTER_CATEGORIES.map((category) => {
                const isActive = activeFilter === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`rgh-filter-pill ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveFilter(category)}
                  >
                    {category}
                  </button>
                )
              })}
            </div>

            {/* 3x2 Soft-Tinted Bento Grid */}
            <div className="rgh-dept-bento">
              {filteredDepartments.map((dept) => {
                const isExpanded = expandedSlug === dept.slug
                const detailId = `dept-detail-${dept.slug}`
                const tone = DEPT_TONE_MAP[dept.id] || 'blue'

                return (
                  <article
                    key={dept.id}
                    id={dept.slug}
                    className={`rgh-dept-card rgh-tone-${tone}`}
                  >
                    <div className="rgh-dept-card-top">
                      <span className="rgh-icon-circle" aria-hidden="true">
                        <HospitalIcon name={dept.iconName} size={26} />
                      </span>
                      <h3>{dept.name}</h3>
                      <p className="rgh-dept-desc">{dept.shortDescription}</p>
                    </div>

                    <div>
                      <div className="rgh-dept-actions">
                        <button
                          type="button"
                          className="rgh-expand-btn"
                          aria-expanded={isExpanded}
                          aria-controls={detailId}
                          onClick={() =>
                            setExpandedSlug((prev) => (prev === dept.slug ? null : dept.slug))
                          }
                        >
                          <span>{isExpanded ? 'Hide details' : 'Learn more'}</span>
                          {isExpanded ? (
                            <ChevronUp size={16} aria-hidden="true" />
                          ) : (
                            <ChevronDown size={16} aria-hidden="true" />
                          )}
                        </button>

                        <Link
                          to={`/contact?dept=${encodeURIComponent(dept.name)}`}
                          className="rgh-btn rgh-btn--sm"
                        >
                          Book / Call
                        </Link>
                      </div>

                      {isExpanded && (
                        <div id={detailId} className="rgh-dept-expand-panel">
                          <p style={{ marginBottom: 8 }}>{dept.overviewDetails}</p>
                          <p
                            style={{
                              marginBottom: 12,
                              fontSize: '0.88rem',
                              color: 'var(--slate-500)',
                            }}
                          >
                            {dept.sourceNote}
                          </p>
                          <a href={HOSPITAL_INFO.contact.mobileHref} className="rgh-inline-link">
                            <Phone size={15} aria-hidden="true" />
                            <span>Call {HOSPITAL_INFO.contact.mobileDisplay}</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Confirm Specialist Availability Band (White band) */}
        <FadeIn>
          <section className="rgh-band rgh-band--white" aria-label="Confirm specialist availability">
            <div className="rgh-container">
              <SectionHeader
                title="Confirm specialist availability"
                subtitle={`Contact ${HOSPITAL_INFO.name} reception directly to verify visiting specialist schedules and OPD timings.`}
              />

              <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
                <a href={HOSPITAL_INFO.contact.mobileHref} className="rgh-btn rgh-btn--lg">
                  <Phone size={18} aria-hidden="true" />
                  <span>Call {HOSPITAL_INFO.contact.mobileDisplay}</span>
                </a>
                <Link to="/contact" className="rgh-btn rgh-btn--lg rgh-btn--outline">
                  <MapPin size={18} aria-hidden="true" />
                  <span>Book appointment &amp; directions</span>
                </Link>
              </div>
            </div>
          </section>
        </FadeIn>
      </div>
    </div>
=======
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
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
  )
}
