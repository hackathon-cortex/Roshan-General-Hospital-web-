import { Link } from 'react-router-dom'
import { useState } from 'react'
<<<<<<< HEAD
import {
  Activity,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Stethoscope,
} from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
import HospitalIcon from '../components/HospitalIcon'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import {
  AboutHospitalIllustration,
=======
import { ArrowRight, Info, Mail, Phone } from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
import {
  AboutHospitalIllustration,
  DepartmentIllustration,
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
  HeroMedicalIllustration,
} from '../components/MedicalIllustration'
import { useToast } from '../components/toastContext'
import { HOSPITAL_INFO } from '../data/hospital'
import { DEPARTMENTS } from '../data/departments'
import { DOCTORS } from '../data/doctors'
import { DIAGNOSTIC_FACILITIES, SURGICAL_AND_THERAPY_SERVICES } from '../data/facilities'

<<<<<<< HEAD
const DEPT_TONE_MAP = {
  'general-medicine': 'blue',
  orthopaedics: 'amber',
  'general-surgery': 'rose',
  gynaecology: 'violet',
  paediatrics: 'teal',
  neurology: 'ice',
}

const DOCTOR_BANNERS = ['blue', 'slate', 'teal']

=======
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
export default function Home() {
  const toast = useToast()
  const [enquiryData, setEnquiryData] = useState({ name: '', phone: '', message: '' })
  const [enquiryErrors, setEnquiryErrors] = useState({})
<<<<<<< HEAD
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null)
=======
  const [demoPreview, setDemoPreview] = useState(null)
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510

  const facilityPreview = [
    ...DIAGNOSTIC_FACILITIES,
    ...SURGICAL_AND_THERAPY_SERVICES.slice(0, 2),
  ]

  const qualitativeHighlights = [
    {
<<<<<<< HEAD
      title: 'Accessible healthcare',
      description: 'Dedicated medical care for individuals and families in Saiyedwadi, Vatva.',
      tone: 'blue',
      icon: HeartHandshake,
    },
    {
      title: 'Medical services',
      description: 'Six listed specialities spanning general medicine and consultant care areas.',
      tone: 'teal',
      icon: Stethoscope,
    },
    {
      title: 'Clinical facilities',
      description: 'Diagnostic imaging, ECG, lab testing, and oxygen support on call.',
      tone: 'amber',
      icon: Activity,
    },
    {
      title: 'Patient assistance',
      description: 'Direct reception guidance by telephone, WhatsApp, or email prior to visiting.',
      tone: 'violet',
      icon: ClipboardCheck,
    },
  ]

  const buildWhatsAppHref = (data) => {
    const text = encodeURIComponent(
      `Hello Roshan General Hospital,\nName: ${data.name}\nPhone: ${data.phone}\nEnquiry: ${data.message}`
    )
    return `https://wa.me/919426007281?text=${text}`
  }

  const buildMailtoHref = () => {
    if (!submittedEnquiry) return HOSPITAL_INFO.contact.emailHref
    const subject = encodeURIComponent(`Website Enquiry from ${submittedEnquiry.name}`)
    const body = encodeURIComponent(
      `Name: ${submittedEnquiry.name}\nPhone: ${submittedEnquiry.phone}\n\nMessage:\n${submittedEnquiry.message}`
    )
    return `${HOSPITAL_INFO.contact.emailHref}?subject=${subject}&body=${body}`
  }

=======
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

>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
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

<<<<<<< HEAD
    const cleaned = {
      name: enquiryData.name.trim(),
      phone: enquiryData.phone.trim(),
      message: enquiryData.message.trim(),
    }

    setEnquiryErrors({})
    setSubmittedEnquiry(cleaned)
    window.open(buildWhatsAppHref(cleaned), '_blank', 'noopener,noreferrer')
    toast.success('Enquiry prepared and opened in WhatsApp reception chat.')
=======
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
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
  }

  return (
    <div className="home">
<<<<<<< HEAD
      {/* Unified Two-Column Light Hero Panel */}
      <PageHero
        showBreadcrumbs={false}
        badge={HOSPITAL_INFO.locationShort}
        title={
          <>
            <span>{HOSPITAL_INFO.hero.headlineLine1}</span>
            <span>{HOSPITAL_INFO.hero.headlineLine2}</span>
          </>
        }
        subtitle={HOSPITAL_INFO.hero.supportingText}
        action={{ label: 'Explore departments', to: '/departments' }}
        illustration={<HeroMedicalIllustration />}
        chips={['General Healthcare', 'Medical Services', 'Diagnostic Facilities']}
        ariaLabel="Roshan General Hospital welcome"
      />

      {/* Highlights Strip — 4 Soft-Tinted Icon Cards (Slate-50 band) */}
      <FadeIn>
        <section className="rgh-band rgh-band--slate" aria-label="Hospital highlights">
          <div className="rgh-container">
            <SectionHeader
              title="Why families choose us"
              subtitle="Accessible medical consultations, diagnostic listings, and direct reception support in Vatva."
            />
            <div className="rgh-highlights-grid">
              {qualitativeHighlights.map((item) => {
                const Icon = item.icon
                return (
                  <article key={item.title} className={`rgh-highlight-card rgh-tone-${item.tone}`}>
                    <span className="rgh-highlight-icon" aria-hidden="true">
                      <Icon size={24} strokeWidth={1.9} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                )
              })}
            </div>
=======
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
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
          </div>
        </section>
      </FadeIn>

<<<<<<< HEAD
      {/* About Section (White band) */}
      <FadeIn>
        <section className="rgh-band rgh-band--white" aria-label="About Roshan General Hospital">
          <div className="rgh-container">
            <SectionHeader
              title="Healthcare with care and clarity"
              subtitle="Serving individuals and families at Silicon Avenue, Saiyedwadi, Vatva."
            />
            <div className="rgh-about-intro-grid">
              <div className="rgh-about-visual-card">
                <AboutHospitalIllustration />
              </div>

              <div>
                <p>{HOSPITAL_INFO.about.overview.paragraphs[0]}</p>
                <ul className="rgh-tick-list">
                  <li className="rgh-tick-item">
                    <CheckCircle2 size={20} className="rgh-tick-icon" aria-hidden="true" />
                    <span>Clear clinical communication and respectful patient consultations.</span>
                  </li>
                  <li className="rgh-tick-item">
                    <CheckCircle2 size={20} className="rgh-tick-icon" aria-hidden="true" />
                    <span>Six medical and surgical department areas coordinated via reception.</span>
                  </li>
                  <li className="rgh-tick-item">
                    <CheckCircle2 size={20} className="rgh-tick-icon" aria-hidden="true" />
                    <span>Convenient Vatva location opposite Gokul Tenament in Saiyedwadi.</span>
                  </li>
                </ul>
                <Link to="/about" className="rgh-btn">
                  <span>Read more about our hospital</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Departments Band (Slate-50 band) */}
      <FadeIn>
        <section className="rgh-band rgh-band--slate" aria-label="Medical departments overview">
          <div className="rgh-container">
            <SectionHeader
              title="Departments and specialities"
              subtitle="Explore six medical and surgical areas — call reception to confirm visiting timings."
            />
            <div className="rgh-dept-bento">
              {DEPARTMENTS.map((dept) => {
                const tone = DEPT_TONE_MAP[dept.id] || 'blue'
                return (
                  <article key={dept.id} className={`rgh-dept-card rgh-tone-${tone}`}>
                    <div className="rgh-dept-card-top">
                      <span className="rgh-icon-circle" aria-hidden="true">
                        <HospitalIcon name={dept.iconName} size={26} />
                      </span>
                      <h3>{dept.name}</h3>
                      <p className="rgh-dept-desc">{dept.shortDescription}</p>
                    </div>
                    <div className="rgh-dept-actions">
                      <Link to={`/departments#${dept.slug}`} className="rgh-inline-link">
                        <span>Learn more</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/contact?dept=${encodeURIComponent(dept.name)}`}
                        className="rgh-btn rgh-btn--sm"
                      >
                        Book / Call
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Doctors Band — Equal-Height Cards (White band) */}
      <FadeIn>
        <section className="rgh-band rgh-band--white" aria-label="Our doctors">
          <div className="rgh-container">
            <SectionHeader
              title="Our doctors"
              subtitle="Meet the physicians and paediatric specialist associated with Roshan General Hospital."
            />

            <div className="rgh-doctors-grid">
              {DOCTORS.map((doctor, idx) => {
                const bannerTone = DOCTOR_BANNERS[idx % DOCTOR_BANNERS.length]
                return (
                  <article key={doctor.id} className="rgh-doctor-card">
                    <div className={`rgh-doctor-banner rgh-doctor-banner--${bannerTone}`}>
                      <div className="rgh-doctor-avatar" aria-hidden="true">
                        {doctor.photo ? (
                          <img src={doctor.photo} alt={doctor.name} />
                        ) : (
                          <span>{doctor.initials}</span>
                        )}
                      </div>
                      <span className="rgh-chip">{doctor.department}</span>
                    </div>

                    <div className="rgh-doctor-body">
                      <h3 className="rgh-doctor-name">{doctor.name}</h3>
                      <p className="rgh-doctor-role">{doctor.designation}</p>
                      <p className="rgh-doctor-bio">{doctor.sourceSummary}</p>

                      <div className="rgh-doctor-actions">
                        <Link
                          to={`/contact?dept=${encodeURIComponent(doctor.department)}`}
                          className="rgh-btn rgh-btn--sm"
                        >
                          <CalendarCheck size={16} aria-hidden="true" />
                          <span>Book appointment</span>
                        </Link>
                        <a
                          href={HOSPITAL_INFO.contact.mobileHref}
                          className="rgh-btn rgh-btn--sm rgh-btn--outline"
                        >
                          <Phone size={15} aria-hidden="true" />
                          <span>Call</span>
                        </a>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <div style={{ textAlign: 'center', marginTop: 32 }}>
              <Link to="/doctors" className="rgh-btn rgh-btn--outline">
                <span>View all doctors and visiting specialists</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Clinical & Diagnostic Facilities Overview (Slate-50 band) */}
      <FadeIn>
        <section className="rgh-band rgh-band--slate" aria-label="Facilities overview">
          <div className="rgh-container">
            <SectionHeader
              title="Diagnostic and clinical facilities"
              subtitle="Imaging, ECG, pathology, respiratory care, and surgical listings — call to confirm availability."
            />
            <div className="rgh-facility-grid">
              {facilityPreview.slice(0, 6).map((item) => (
                <article key={item.id} className={`rgh-facility-card rgh-tone-${item.tone || 'blue'}`}>
                  <span className="rgh-icon-circle" aria-hidden="true">
                    <HospitalIcon name={item.iconName} size={25} />
                  </span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <span className="rgh-status-chip">{item.status}</span>
                </article>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: 32 }}>
              <Link to="/facilities" className="rgh-btn">
                <span>Explore all facilities and surgical care</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
=======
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
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
          </div>
        </section>
      </FadeIn>

<<<<<<< HEAD
      {/* Contact Hospital Band (White band) */}
      <FadeIn>
        <section id="feedback-form" className="rgh-band rgh-band--white" aria-label="Contact hospital">
          <div className="rgh-container">
            <SectionHeader
              title={`Contact ${HOSPITAL_INFO.name}`}
              subtitle="Call reception directly or send a WhatsApp enquiry for doctor timings and appointments."
            />

            <div className="rgh-contact-split">
              <div className="rgh-reception-card">
                <h3>Hospital reception</h3>
                <p>
                  Speak with our Vatva reception desk for doctor schedules, diagnostic availability,
                  or route guidance.
                </p>

                <div className="rgh-reception-rows">
                  <div className="rgh-reception-row">
                    <span className="rgh-reception-icon" aria-hidden="true">
                      <Phone size={18} />
                    </span>
                    <div>
                      <span className="rgh-reception-label">Mobile</span>
                      <a href={HOSPITAL_INFO.contact.mobileHref} className="rgh-reception-value">
                        {HOSPITAL_INFO.contact.mobileDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="rgh-reception-row">
                    <span className="rgh-reception-icon" aria-hidden="true">
                      <Phone size={18} />
                    </span>
                    <div>
                      <span className="rgh-reception-label">Landline</span>
                      <a href={HOSPITAL_INFO.contact.landlineHref} className="rgh-reception-value">
                        {HOSPITAL_INFO.contact.landlineDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="rgh-reception-row">
                    <span className="rgh-reception-icon" aria-hidden="true">
                      <Mail size={18} />
                    </span>
                    <div>
                      <span className="rgh-reception-label">Email</span>
                      <a href={HOSPITAL_INFO.contact.emailHref} className="rgh-reception-value">
                        {HOSPITAL_INFO.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="rgh-reception-row">
                    <span className="rgh-reception-icon" aria-hidden="true">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <span className="rgh-reception-label">Address</span>
                      <div style={{ fontWeight: 500, color: 'var(--slate-700)' }}>
                        {HOSPITAL_INFO.address.full} PIN: {HOSPITAL_INFO.pinCode}.
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
                  <Link to="/location" className="rgh-btn rgh-btn--outline">
                    <MapPin size={17} aria-hidden="true" />
                    <span>View map &amp; directions</span>
                  </Link>
                </div>
              </div>

              <div className="rgh-form-card">
                <h3 style={{ marginTop: 0 }}>Send a quick enquiry</h3>
                <p style={{ marginBottom: 20 }}>
                  Fill in your details to send an appointment or schedule enquiry via WhatsApp.
                </p>

                <form onSubmit={handleEnquirySubmit} noValidate>
                  <div className="rgh-form-grid">
                    <div className="rgh-form-group">
                      <label htmlFor="home-enquiry-name">Full name *</label>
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

                    <div className="rgh-form-group">
                      <label htmlFor="home-enquiry-phone">Phone number *</label>
                      <input
                        type="tel"
                        id="home-enquiry-phone"
                        name="phone"
                        placeholder="Enter 10-digit phone number"
                        value={enquiryData.phone}
                        onChange={(e) => {
                          setEnquiryData((prev) => ({ ...prev, phone: e.target.value }))
                          if (enquiryErrors.phone)
                            setEnquiryErrors((prev) => ({ ...prev, phone: '' }))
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

                  <div className="rgh-form-group">
                    <label htmlFor="home-enquiry-message">Message *</label>
                    <textarea
                      id="home-enquiry-message"
                      name="message"
                      placeholder="Write your enquiry or preferred department"
                      rows="4"
                      value={enquiryData.message}
                      onChange={(e) => {
                        setEnquiryData((prev) => ({ ...prev, message: e.target.value }))
                        if (enquiryErrors.message)
                          setEnquiryErrors((prev) => ({ ...prev, message: '' }))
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

                  <button type="submit" className="rgh-btn rgh-btn--lg">
                    <Send size={17} aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </button>
                </form>

                {submittedEnquiry && (
                  <div className="rgh-form-submit-box" role="status" aria-live="polite">
                    <strong style={{ display: 'block', marginBottom: 6 }}>
                      Enquiry ready for hospital reception
                    </strong>
                    <p style={{ marginBottom: 14, fontSize: '0.94rem' }}>
                      If WhatsApp did not open automatically, click below or send by email instead.
                    </p>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      <a
                        href={buildWhatsAppHref(submittedEnquiry)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rgh-btn rgh-btn--sm"
                      >
                        <MessageCircle size={16} aria-hidden="true" />
                        <span>Open WhatsApp</span>
                      </a>
                      <a href={buildMailtoHref()} className="rgh-btn rgh-btn--sm rgh-btn--outline">
                        <Mail size={16} aria-hidden="true" />
                        <span>Send by email</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
=======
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
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
          </div>
        </section>
      </FadeIn>
    </div>
  )
}
