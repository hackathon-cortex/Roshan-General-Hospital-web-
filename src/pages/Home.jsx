import { Link } from 'react-router-dom'
import { useState } from 'react'
import { ArrowRight, Info, Mail, Phone } from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
import {
  AboutHospitalIllustration,
  DepartmentIllustration,
  HeroMedicalIllustration,
} from '../components/MedicalIllustration'
import { useToast } from '../components/toastContext'
import { HOSPITAL_INFO } from '../data/hospital'
import { DEPARTMENTS } from '../data/departments'
import { DOCTORS } from '../data/doctors'
import { DIAGNOSTIC_FACILITIES, SURGICAL_AND_THERAPY_SERVICES } from '../data/facilities'

export default function Home() {
  const toast = useToast()
  const [enquiryData, setEnquiryData] = useState({ name: '', phone: '', message: '' })
  const [enquiryErrors, setEnquiryErrors] = useState({})
  const [demoPreview, setDemoPreview] = useState(null)

  const facilityPreview = [
    ...DIAGNOSTIC_FACILITIES,
    ...SURGICAL_AND_THERAPY_SERVICES.slice(0, 2),
  ]

  const qualitativeHighlights = [
    {
      title: 'Accessible Healthcare',
      description: 'Dedicated medical care for individuals and families in Saiyedwadi, Vatva.',
    },
    {
      title: 'Medical Services',
      description: 'Six listed specialities spanning general medicine and consultant care areas.',
    },
    {
      title: 'Clinical Facilities',
      description: 'Diagnostic imaging, ECG, lab testing, and oxygen listings (confirm availability).',
    },
    {
      title: 'Patient Assistance',
      description: 'Direct reception guidance by telephone or email prior to visiting.',
    },
  ]

  const handleEnquirySubmit = (e) => {
    e.preventDefault()
    const nextErrors = {}
    const digitsOnly = enquiryData.phone.replace(/\D/g, '')
    if (!enquiryData.name.trim() || enquiryData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).'
    }
    if (!enquiryData.phone.trim() || digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid 10 to 15 digit phone number.'
    }
    if (!enquiryData.message.trim() || enquiryData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).'
    }

    if (Object.keys(nextErrors).length > 0) {
      setEnquiryErrors(nextErrors)
      toast.error('Please review the highlighted fields.')
      return
    }

    setEnquiryErrors({})
    setDemoPreview({
      name: enquiryData.name.trim(),
      phone: enquiryData.phone.trim(),
      message: enquiryData.message.trim(),
    })
    toast.info(
      'Demo mode: No backend is connected. Please use Call or Email below to contact the hospital.',
      5000
    )
  }

  const buildMailtoHref = () => {
    if (!demoPreview) return HOSPITAL_INFO.contact.emailHref
    const subject = encodeURIComponent(`Website Enquiry from ${demoPreview.name}`)
    const body = encodeURIComponent(
      `Name: ${demoPreview.name}\nPhone: ${demoPreview.phone}\n\nMessage:\n${demoPreview.message}`
    )
    return `${HOSPITAL_INFO.contact.emailHref}?subject=${subject}&body=${body}`
  }

  return (
    <div className="home">
      {/* Expressive Two-Column Asymmetric Hero */}
      <section className="hero-premium" role="banner">
        <div>
          <div className="hero-label">
            <span className="editorial-dot" aria-hidden="true" />
            <span>{HOSPITAL_INFO.hero.badge}</span>
          </div>
          <h1 className="hero-heading-expressive">
            <span>{HOSPITAL_INFO.hero.headlineLine1}</span>
            <span>{HOSPITAL_INFO.hero.headlineLine2}</span>
          </h1>
          <p className="hero-description">{HOSPITAL_INFO.hero.supportingText}</p>
          <div className="hero-actions">
            <Link className="btn btn-large" to="/contact">
              <Phone size={18} aria-hidden="true" />
              <span>{HOSPITAL_INFO.hero.primaryCta}</span>
            </Link>
            <Link className="btn btn-outline-large" to="/departments">
              <span>{HOSPITAL_INFO.hero.secondaryCta}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <HeroMedicalIllustration />
      </section>

      {/* Qualitative Highlights Strip */}
      <FadeIn>
        <section className="highlights-strip" aria-label="Hospital highlights">
          {qualitativeHighlights.map((item) => (
            <div key={item.title} className="highlights-strip-item">
              <h2 className="highlights-strip-title">
                <span className="editorial-dot" aria-hidden="true" />
                <span>{item.title}</span>
              </h2>
              <p>{item.description}</p>
            </div>
          ))}
        </section>
      </FadeIn>

      {/* Editorial About Section */}
      <FadeIn>
        <section className="about-split-hero" aria-label="About Roshan General Hospital">
          <div className="about-illustration-panel">
            <AboutHospitalIllustration />
          </div>

          <div className="about-split-content">
            <span className="editorial-eyebrow">
              <span className="editorial-dot" aria-hidden="true" />
              ABOUT US
            </span>
            <h2>Healthcare With Care, Commitment &amp; Compassion.</h2>
            <p>{HOSPITAL_INFO.about.overview.paragraphs[0]}</p>
            <p>{HOSPITAL_INFO.about.overview.paragraphs[1]}</p>
            <Link to="/about" className="editorial-inline-link">
              <span>Read more about Roshan General Hospital</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </FadeIn>

      {/* Asymmetric Departments Band */}
      <FadeIn>
        <section className="home-departments-band" aria-label="Medical departments overview">
          <div className="home-departments-layout">
            <div className="home-departments-lead">
              <span className="editorial-eyebrow">
                <span className="editorial-dot" aria-hidden="true" />
                Medical Specialities
              </span>
              <h2>Departments &amp; Speciality Areas</h2>
              <p>
                Historically documented departments associated with {HOSPITAL_INFO.name}.
                Consultant schedules and current availability should be verified directly with
                reception prior to visiting.
              </p>
              <Link to="/departments" className="btn">
                <span>Explore All Departments</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="home-dept-list">
              {DEPARTMENTS.map((dept) => (
                <Link
                  key={dept.id}
                  to={`/departments#${dept.slug}`}
                  className="home-dept-tile"
                >
                  <div>
                    <div className="home-dept-tile-top">
                      <DepartmentIllustration id={dept.id} />
                      <h3>{dept.name}</h3>
                    </div>
                    <p>{dept.shortDescription}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Associated Doctors Overview */}
      <FadeIn>
        <section className="home-doctors-band" aria-label="Associated doctors">
          <div className="home-band-header">
            <div>
              <h2 className="section-heading">Associated Doctors</h2>
              <p>
                Publicly listed medical professionals associated with {HOSPITAL_INFO.name}. Please
                contact reception to confirm consultation timings.
              </p>
            </div>
            <Link to="/doctors" className="editorial-inline-link">
              <span>View Doctors Directory</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="home-doctors-grid">
            {DOCTORS.map((doctor) => (
              <article key={doctor.id} className="home-doctor-card">
                <div>
                  <div className="home-doctor-top">
                    <div className="doctor-monogram" aria-hidden="true">
                      {doctor.initials}
                    </div>
                    <div>
                      <h3>{doctor.name}</h3>
                      <p className="home-doctor-role">{doctor.designation}</p>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.94rem', margin: '0 0 16px' }}>{doctor.sourceSummary}</p>
                </div>
                <Link to="/doctors" className="editorial-inline-link">
                  <span>View profile &amp; enquiry details</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Clinical & Diagnostic Facilities Overview Strip */}
      <FadeIn>
        <section className="home-facilities-strip" aria-label="Facilities overview">
          <div>
            <h2 className="section-heading" style={{ fontSize: '1.55rem' }}>
              Facilities &amp; Clinical Listings
            </h2>
            <p style={{ margin: 0, maxWidth: '64ch' }}>
              Historically advertised diagnostic and surgical support services (subject to current
              verification by hospital management).
            </p>
            <div className="home-facility-pills">
              {facilityPreview.map((item) => (
                <span key={item.id} className="facility-chip">
                  {item.name}
                </span>
              ))}
            </div>
          </div>
          <div>
            <Link to="/facilities" className="btn btn-secondary">
              <span>Explore Facilities</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </FadeIn>

      {/* Contact Hospital Section Near Footer */}
      <FadeIn>
        <section id="feedback-form" className="home-contact-band" aria-label="Contact hospital">
          <div className="home-contact-details">
            <span className="editorial-eyebrow">
              <span className="editorial-dot" aria-hidden="true" />
              Hospital Reception
            </span>
            <h2>Contact {HOSPITAL_INFO.name}</h2>
            <p style={{ margin: '0 0 16px' }}>
              Reach our Vatva reception desk for doctor consultation schedules, diagnostic
              confirmation, or general enquiries.
            </p>

            <div className="home-contact-list">
              <div className="home-contact-row">
                <span className="home-contact-label">Address</span>
                <span style={{ color: 'var(--color-deep-blue)', fontWeight: 500 }}>
                  {HOSPITAL_INFO.address.full} PIN: {HOSPITAL_INFO.pinCode}.
                </span>
              </div>
              <div className="home-contact-row">
                <span className="home-contact-label">Mobile</span>
                <a href={HOSPITAL_INFO.contact.mobileHref} className="home-contact-value">
                  {HOSPITAL_INFO.contact.mobileDisplay}
                </a>
              </div>
              <div className="home-contact-row">
                <span className="home-contact-label">Landline</span>
                <a href={HOSPITAL_INFO.contact.landlineHref} className="home-contact-value">
                  {HOSPITAL_INFO.contact.landlineDisplay}
                </a>
              </div>
              <div className="home-contact-row">
                <span className="home-contact-label">Email</span>
                <a href={HOSPITAL_INFO.contact.emailHref} className="home-contact-value">
                  {HOSPITAL_INFO.contact.email}
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/location" className="btn btn-secondary">
                <span>View Location &amp; Map</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={HOSPITAL_INFO.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-inline-link"
              >
                {HOSPITAL_INFO.maps.label}
              </a>
            </div>
          </div>

          <div className="home-form-card">
            <h3 style={{ margin: '0 0 12px', fontSize: '1.28rem' }}>Send a General Enquiry</h3>
            <div className="notice-callout" style={{ marginBottom: 20 }}>
              <Info size={18} aria-hidden="true" />
              <span>
                <strong>Demo Notice:</strong> No backend server is connected. Validating this form
                prepares your message for your email app or direct telephone enquiry.
              </span>
            </div>

            <form onSubmit={handleEnquirySubmit} noValidate className="feedback-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="home-enquiry-name" className="field-label">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    id="home-enquiry-name"
                    name="name"
                    placeholder="Enter your full name"
                    value={enquiryData.name}
                    onChange={(e) => {
                      setEnquiryData((prev) => ({ ...prev, name: e.target.value }))
                      if (enquiryErrors.name) setEnquiryErrors((prev) => ({ ...prev, name: '' }))
                    }}
                    aria-required="true"
                    aria-invalid={Boolean(enquiryErrors.name)}
                  />
                  {enquiryErrors.name && (
                    <span className="form-error-msg" role="alert">
                      {enquiryErrors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="home-enquiry-phone" className="field-label">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="home-enquiry-phone"
                    name="phone"
                    placeholder="Enter phone number"
                    value={enquiryData.phone}
                    onChange={(e) => {
                      setEnquiryData((prev) => ({ ...prev, phone: e.target.value }))
                      if (enquiryErrors.phone) setEnquiryErrors((prev) => ({ ...prev, phone: '' }))
                    }}
                    aria-required="true"
                    aria-invalid={Boolean(enquiryErrors.phone)}
                  />
                  {enquiryErrors.phone && (
                    <span className="form-error-msg" role="alert">
                      {enquiryErrors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="home-enquiry-message" className="field-label">
                  Your Message *
                </label>
                <textarea
                  id="home-enquiry-message"
                  name="message"
                  placeholder="Write your enquiry message"
                  rows="4"
                  value={enquiryData.message}
                  onChange={(e) => {
                    setEnquiryData((prev) => ({ ...prev, message: e.target.value }))
                    if (enquiryErrors.message) setEnquiryErrors((prev) => ({ ...prev, message: '' }))
                  }}
                  aria-required="true"
                  aria-invalid={Boolean(enquiryErrors.message)}
                />
                {enquiryErrors.message && (
                  <span className="form-error-msg" role="alert">
                    {enquiryErrors.message}
                  </span>
                )}
              </div>

              <button type="submit" className="btn btn-large">
                Prepare Enquiry (Demo Mode)
              </button>
            </form>

            {demoPreview && (
              <div className="demo-submit-box" role="status" aria-live="polite">
                <h4>Enquiry Prepared — Demo Mode (Not Transmitted Automatically)</h4>
                <p style={{ margin: 0 }}>
                  Please send this enquiry using your email application or call reception directly.
                </p>
                <div className="demo-submit-actions">
                  <a href={buildMailtoHref()} className="btn" style={{ padding: '10px 18px' }}>
                    <Mail size={16} aria-hidden="true" />
                    <span>Send via Email App</span>
                  </a>
                  <a
                    href={HOSPITAL_INFO.contact.mobileHref}
                    className="btn btn-secondary"
                    style={{ padding: '10px 18px' }}
                  >
                    <Phone size={16} aria-hidden="true" />
                    <span>Call {HOSPITAL_INFO.contact.mobileDisplay}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>
      </FadeIn>
    </div>
  )
}
