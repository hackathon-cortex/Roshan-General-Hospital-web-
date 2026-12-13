import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AlertCircle, ChevronDown, ChevronUp, MapPin, Phone } from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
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

  useEffect(() => {
    if (!hash) return
    const slug = hash.replace('#', '')
    const found = DEPARTMENTS.find((d) => d.slug === slug)
    if (found) {
      setActiveFilter('All')
      setExpandedSlug(found.slug)
      setTimeout(() => {
        const el = document.getElementById(found.slug)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 150)
    }
  }, [hash])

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
  )
}
