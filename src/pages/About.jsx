import { Link } from 'react-router-dom'
import { ArrowRight, Info, Mail, MapPin, Phone } from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
import { AboutHospitalIllustration } from '../components/MedicalIllustration'
import { HOSPITAL_INFO } from '../data/hospital'

export default function About() {
  const { about } = HOSPITAL_INFO

  const qualitativeHighlights = [
    {
      title: 'Accessible Healthcare',
      description: 'Positioned in Saiyedwadi, Vatva to serve individuals and local families.',
    },
    {
      title: 'Medical Services',
      description: 'Directory-associated consultations spanning general medicine and specialities.',
    },
    {
      title: 'Clinical Facilities',
      description: 'Historically listed diagnostics, respiratory care, and surgical procedures.',
    },
    {
      title: 'Patient Assistance',
      description: 'Clear reception contact channels to verify schedules prior to visiting.',
    },
  ]

  return (
    <section className="section">
      {/* Editorial Two-Column About Hero */}
      <div className="about-split-hero" style={{ marginTop: 12 }}>
        <div className="about-illustration-panel">
          <AboutHospitalIllustration />
        </div>

        <div className="about-split-content">
          <span className="editorial-eyebrow">
            <span className="editorial-dot" aria-hidden="true" />
            ABOUT US
          </span>
          <h1 style={{ fontSize: 'clamp(2.05rem, 3.6vw, 2.85rem)', lineHeight: 1.15, marginBottom: 18 }}>
            Healthcare With Care, Commitment &amp; Compassion.
          </h1>
          <p>{about.overview.paragraphs[0]}</p>
          <p>{about.overview.paragraphs[1]}</p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: 22 }}>
            <Link to="/contact" className="btn">
              <Phone size={16} aria-hidden="true" />
              <span>Contact Reception</span>
            </Link>
            <Link to="/location" className="btn btn-secondary">
              <MapPin size={16} aria-hidden="true" />
              <span>Vatva Location</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Horizontal Qualitative Highlights Strip */}
      <FadeIn>
        <div className="highlights-strip" aria-label="Hospital qualitative highlights">
          {qualitativeHighlights.map((item) => (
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

      {/* Editorial Three-Column Pillars */}
      <FadeIn>
        <div className="about-pillars-grid">
          <div className="about-pillar">
            <h2>{about.approach.heading}</h2>
            {about.approach.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="about-pillar">
            <h2>{about.commitment.heading}</h2>
            {about.commitment.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="about-pillar">
            <h2>{about.medicalServices.heading}</h2>
            {about.medicalServices.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            <div className="about-pillar-links">
              <Link to="/departments" className="editorial-inline-link">
                <span>View Departments</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/facilities" className="editorial-inline-link">
                <span>View Facilities</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Hospital Location Summary Band */}
      <FadeIn>
        <div className="about-location-band">
          <div>
            <h2 style={{ margin: '0 0 8px' }}>{about.location.heading}</h2>
            <p style={{ margin: '0 0 6px', fontWeight: 600, color: 'var(--color-deep-blue)' }}>
              {HOSPITAL_INFO.address.full} PIN: {HOSPITAL_INFO.pinCode}.
            </p>
            <p style={{ margin: 0 }}>{about.location.description}</p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              href={HOSPITAL_INFO.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              <MapPin size={16} aria-hidden="true" />
              <span>{HOSPITAL_INFO.maps.label}</span>
            </a>
            <a href={HOSPITAL_INFO.contact.mobileHref} className="btn btn-secondary">
              <Phone size={16} aria-hidden="true" />
              <span>{HOSPITAL_INFO.contact.mobileDisplay}</span>
            </a>
            <a href={HOSPITAL_INFO.contact.emailHref} className="btn btn-secondary">
              <Mail size={16} aria-hidden="true" />
              <span>Email Hospital</span>
            </a>
          </div>
        </div>

        <div className="notice-callout" style={{ marginTop: 28 }}>
          <Info size={18} aria-hidden="true" />
          <span>{about.configurableNote}</span>
        </div>
      </FadeIn>
    </section>
  )
}
