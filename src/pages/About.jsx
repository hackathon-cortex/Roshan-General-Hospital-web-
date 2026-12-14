import { Link } from 'react-router-dom'
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  Info,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import { AboutHospitalIllustration } from '../components/MedicalIllustration'
import { HOSPITAL_INFO } from '../data/hospital'

export default function About() {
  const { about } = HOSPITAL_INFO

  const qualitativeHighlights = [
    {
      title: 'Accessible healthcare',
      description: 'Positioned in Saiyedwadi, Vatva to serve individuals and local families.',
      tone: 'blue',
      icon: HeartHandshake,
    },
    {
      title: 'Medical services',
      description: 'Consultations spanning general medicine and six listed specialities.',
      tone: 'teal',
      icon: Stethoscope,
    },
    {
      title: 'Clinical facilities',
      description: 'Diagnostic imaging, respiratory care, laboratory, and surgical support.',
      tone: 'amber',
      icon: Activity,
    },
    {
      title: 'Patient assistance',
      description: 'Clear reception contact channels to confirm schedules before visiting.',
      tone: 'violet',
      icon: ClipboardCheck,
    },
  ]

  return (
    <div>
      <PageHero
        title="About Us"
        subtitle={about.subtitle}
        action={{ label: 'Explore departments', to: '/departments' }}
        illustration={<AboutHospitalIllustration />}
        chips={['Saiyedwadi, Vatva', 'Patient-first care', 'Direct reception']}
      />

      <div id="page-content">
        {/* Short Intro + 3 Tick Points (Slate-50 band) */}
        <section className="rgh-band rgh-band--slate" aria-label="Hospital overview">
          <div className="rgh-container">
            <SectionHeader
              title="Healthcare with care and commitment"
              subtitle="Local community healthcare at Silicon Avenue, Saiyedwadi, Vatva, Ahmedabad."
            />

            <div className="rgh-about-intro-grid">
              <div className="rgh-about-visual-card">
                <AboutHospitalIllustration />
              </div>

              <div>
                <p>
                  Roshan General Hospital serves residents across Saiyedwadi and Vatva as an
                  accessible local point of care for primary medical consultations and diagnostic
                  guidance.
                </p>

                <ul className="rgh-tick-list">
                  <li className="rgh-tick-item">
                    <CheckCircle2 size={20} className="rgh-tick-icon" aria-hidden="true" />
                    <span>
                      Attentive consultations across general medicine and visiting specialist areas.
                    </span>
                  </li>
                  <li className="rgh-tick-item">
                    <CheckCircle2 size={20} className="rgh-tick-icon" aria-hidden="true" />
                    <span>
                      Transparent reception support to verify doctor timings and facility
                      availability.
                    </span>
                  </li>
                  <li className="rgh-tick-item">
                    <CheckCircle2 size={20} className="rgh-tick-icon" aria-hidden="true" />
                    <span>
                      Accessible neighbourhood address opposite Gokul Tenament in Vatva, Ahmedabad.
                    </span>
                  </li>
                </ul>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Link to="/contact" className="rgh-btn">
                    <Phone size={16} aria-hidden="true" />
                    <span>Contact reception</span>
                  </Link>
                  <Link to="/location" className="rgh-btn rgh-btn--outline">
                    <MapPin size={16} aria-hidden="true" />
                    <span>Vatva location</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Equal Highlight Cards (White band) */}
        <FadeIn>
          <section className="rgh-band rgh-band--white" aria-label="Hospital highlights">
            <div className="rgh-container">
              <SectionHeader
                title="How we serve patients"
                subtitle="Four core commitments guiding consultations, diagnostics, and patient assistance."
              />

              <div className="rgh-highlights-grid">
                {qualitativeHighlights.map((item) => {
                  const Icon = item.icon
                  return (
                    <article key={item.title} className={`rgh-highlight-card rgh-tone-${item.tone}`}>
                      <span className="rgh-highlight-icon" aria-hidden="true">
                        <Icon size={25} strokeWidth={1.9} />
                      </span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </article>
                  )
                })}
              </div>
            </div>
          </section>
        </FadeIn>

        {/* Merged 3-Column Framed Section: Approach, Commitment, Medical Services (Slate-50 band) */}
        <FadeIn>
          <section className="rgh-band rgh-band--slate" aria-label="Care principles and services">
            <div className="rgh-container">
              <SectionHeader
                title="Our approach, commitment, and services"
                subtitle="Clear communication, patient privacy, and coordinated care across our medical areas."
              />

              <div className="rgh-pillars-frame" style={{ background: '#FFFFFF' }}>
                <div className="rgh-pillar-col">
                  <span className="rgh-pillar-circle rgh-pillar-circle--blue" aria-hidden="true">
                    <HeartHandshake size={23} />
                  </span>
                  <h3>Our approach</h3>
                  <p>
                    We focus on clear communication, attentive clinical assessment, and practical
                    guidance so patients and families can make informed health decisions.
                  </p>
                </div>

                <div className="rgh-pillar-col">
                  <span className="rgh-pillar-circle rgh-pillar-circle--teal" aria-hidden="true">
                    <ShieldCheck size={23} />
                  </span>
                  <h3>Our commitment</h3>
                  <p>
                    Every patient visit is guided by respect, privacy, and honest reception guidance
                    to confirm doctor timings and services before you travel.
                  </p>
                </div>

                <div className="rgh-pillar-col">
                  <span className="rgh-pillar-circle rgh-pillar-circle--amber" aria-hidden="true">
                    <Stethoscope size={23} />
                  </span>
                  <h3>Medical services</h3>
                  <p>
                    Care areas span general medicine, orthopaedics, general surgery, gynaecology,
                    paediatrics, and neurology alongside diagnostic support.
                  </p>
                  <div className="rgh-pillar-links">
                    <Link to="/departments" className="rgh-inline-link">
                      <span>View departments</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <Link to="/facilities" className="rgh-inline-link">
                      <span>View facilities</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </FadeIn>

        {/* Location Summary Band (White band) */}
        <FadeIn>
          <section className="rgh-band rgh-band--white" aria-label="Hospital location summary">
            <div className="rgh-container">
              <SectionHeader
                title={about.location.heading}
                subtitle={about.location.description}
              />

              <div className="rgh-about-location-card">
                <div>
                  <h3 style={{ marginTop: 0, marginBottom: 8 }}>{HOSPITAL_INFO.name}</h3>
                  <p style={{ marginBottom: 4, fontWeight: 600, color: 'var(--navy)' }}>
                    {HOSPITAL_INFO.address.full} PIN: {HOSPITAL_INFO.pinCode}.
                  </p>
                  <p style={{ marginBottom: 0, color: 'var(--slate-600)' }}>
                    Landmark: {HOSPITAL_INFO.landmark}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <a
                    href={HOSPITAL_INFO.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rgh-btn"
                  >
                    <MapPin size={16} aria-hidden="true" />
                    <span>{HOSPITAL_INFO.maps.label}</span>
                  </a>
                  <a href={HOSPITAL_INFO.contact.mobileHref} className="rgh-btn rgh-btn--outline">
                    <Phone size={16} aria-hidden="true" />
                    <span>{HOSPITAL_INFO.contact.mobileDisplay}</span>
                  </a>
                  <a href={HOSPITAL_INFO.contact.emailHref} className="rgh-btn rgh-btn--outline">
                    <Mail size={16} aria-hidden="true" />
                    <span>Email hospital</span>
                  </a>
                </div>
              </div>

              <div className="notice-callout" style={{ marginTop: 24 }}>
                <Info size={18} aria-hidden="true" />
                <span>{about.configurableNote}</span>
              </div>
            </div>
          </section>
        </FadeIn>
      </div>
    </div>
  )
}
