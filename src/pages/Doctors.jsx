import { Link } from 'react-router-dom'
<<<<<<< HEAD
import { CalendarCheck, Clock, Mail, MessageCircle, Phone, Stethoscope } from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
import { HeroMedicalIllustration } from '../components/MedicalIllustration'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import { DOCTORS, DOCTORS_NOTICE, VISITING_SPECIALISTS } from '../data/doctors'
import { HOSPITAL_INFO } from '../data/hospital'

const DOCTOR_BANNERS = ['blue', 'slate', 'teal']

const WHATSAPP_OPD_URL =
  'https://wa.me/919426007281?text=' +
  encodeURIComponent(
    'Hello Roshan General Hospital, I would like to confirm today’s OPD timings for a doctor consultation.'
  )

export default function Doctors() {
  return (
    <div>
      <PageHero
        title="Doctors Directory"
        subtitle="Primary physicians, paediatric care, and visiting specialist departments at Roshan General Hospital."
        action={{
          label: 'Call reception',
          href: HOSPITAL_INFO.contact.mobileHref,
          icon: Phone,
        }}
        illustration={<HeroMedicalIllustration />}
        chips={['General Physicians', 'Paediatrics', 'Visiting Specialists']}
      />

      <div id="page-content">
        {/* Primary Doctors Section (Slate-50 band) */}
        <section className="rgh-band rgh-band--slate" aria-label="Our doctors">
          <div className="rgh-container">
            <SectionHeader
              title="Our doctors"
              subtitle="Consult with our general physicians and paediatric specialist — call reception to confirm daily OPD timings."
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
          </div>
        </section>

        {/* Visiting Doctors and Specialists Section (White band) */}
        <FadeIn>
          <section className="rgh-band rgh-band--white" aria-label="Visiting doctors and specialists">
            <div className="rgh-container">
              <SectionHeader
                title="Visiting doctors and specialists"
                subtitle="Specialist consultation slots coordinated through reception. Call to confirm visiting days and consultant details."
              />

              <div className="rgh-visiting-grid">
                {VISITING_SPECIALISTS.map((slot) => {
                  const bannerTone = slot.tone === 'green' || slot.tone === 'navy' ? 'blue' : slot.tone
                  return (
                    <article
                      key={slot.id}
                      className="rgh-doctor-card rgh-doctor-card--compact"
                      data-placeholder={slot.placeholder ? 'true' : 'false'}
                    >
                      <div className={`rgh-doctor-banner rgh-doctor-banner--${bannerTone || 'slate'}`}>
                        <div className="rgh-doctor-avatar" aria-hidden="true">
                          {slot.photo ? (
                            <img src={slot.photo} alt={slot.specialty} />
                          ) : (
                            <span>{slot.initials}</span>
                          )}
                        </div>
                        <span className="rgh-chip">
                          <Stethoscope size={13} aria-hidden="true" />
                          <span>{slot.department}</span>
                        </span>
                      </div>

                      <div className="rgh-doctor-body">
                        <h3 className="rgh-doctor-name">{slot.specialty}</h3>
                        <p className="rgh-doctor-role">{slot.name}</p>
                        <p className="rgh-doctor-bio" style={{ marginBottom: 14 }}>
                          {slot.designation}
                        </p>

                        <div className="rgh-visiting-meta">
                          <Clock size={14} aria-hidden="true" />
                          <span>Visiting day: {slot.visitingDay}</span>
                        </div>

                        <div className="rgh-doctor-actions">
                          <Link
                            to={`/contact?dept=${encodeURIComponent(slot.department)}`}
                            className="rgh-btn rgh-btn--sm"
                          >
                            <CalendarCheck size={15} aria-hidden="true" />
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
            </div>
          </section>
        </FadeIn>

        {/* OPD Timings & Direct Confirmation Strip (Slate-50 band) */}
        <FadeIn>
          <section className="rgh-band rgh-band--slate" aria-label="OPD timings and appointments">
            <div className="rgh-container">
              <SectionHeader
                title="OPD timings and enquiries"
                subtitle={DOCTORS_NOTICE.message}
              />

              <div className="rgh-opd-strip">
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span
                    className="rgh-icon-circle"
                    style={{ background: '#FFFFFF', color: 'var(--navy)' }}
                    aria-hidden="true"
                  >
                    <Clock size={24} />
                  </span>
                  <div>
                    <h3 style={{ margin: '0 0 4px' }}>OPD timings: call reception</h3>
                    <p style={{ margin: 0, color: 'var(--slate-600)' }}>
                      Confirm today’s consultation schedule via WhatsApp, mobile (
                      {HOSPITAL_INFO.contact.mobileDisplay}), or email.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <a
                    href={WHATSAPP_OPD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rgh-btn"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>WhatsApp reception</span>
                  </a>
                  <a href={HOSPITAL_INFO.contact.mobileHref} className="rgh-btn rgh-btn--outline">
                    <Phone size={17} aria-hidden="true" />
                    <span>{HOSPITAL_INFO.contact.mobileDisplay}</span>
                  </a>
                  <a href={HOSPITAL_INFO.contact.emailHref} className="rgh-btn rgh-btn--outline">
                    <Mail size={17} aria-hidden="true" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </FadeIn>
      </div>
    </div>
=======
import { AlertCircle, Mail, Phone } from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
import { DOCTORS, DOCTORS_NOTICE } from '../data/doctors'
import { HOSPITAL_INFO } from '../data/hospital'

export default function Doctors() {
  return (
    <section className="section">
      {/* Editorial Header */}
      <div className="editorial-page-header">
        <span className="editorial-eyebrow">
          <span className="editorial-dot" aria-hidden="true" />
          {HOSPITAL_INFO.name}
        </span>
        <h1>Doctors Directory</h1>
        <p className="editorial-page-lead">
          Publicly listed medical professionals associated with {HOSPITAL_INFO.name} in Vatva,
          Ahmedabad.
        </p>
      </div>

      <div className="notice-callout" role="note" aria-label={DOCTORS_NOTICE.title}>
        <AlertCircle size={20} aria-hidden="true" />
        <div>
          <strong>{DOCTORS_NOTICE.title}: </strong>
          <span>{DOCTORS_NOTICE.message}</span>
        </div>
      </div>

      {/* Professional Doctors Directory */}
      <div className="doctor-directory-list">
        {DOCTORS.map((doctor) => (
          <article key={doctor.id} className="doctor-directory-entry">
            <div className="doctor-monogram" aria-hidden="true">
              {doctor.initials}
            </div>

            <div>
              <h2 className="doctor-entry-name">{doctor.name}</h2>
              <p className="doctor-entry-designation">{doctor.designation}</p>
              <p className="doctor-entry-association">{doctor.hospitalAssociation}</p>
              <p className="doctor-entry-summary">{doctor.sourceSummary}</p>
              <div className="doctor-entry-tags">
                {doctor.tags.map((tag) => (
                  <span key={tag} className="doctor-tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="doctor-entry-actions">
              <Link to="/contact" className="btn">
                Enquire With Hospital
              </Link>
              <a href={HOSPITAL_INFO.contact.mobileHref} className="btn btn-secondary">
                Call Reception
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Verification Guidelines */}
      <FadeIn>
        <div className="policy-columns" aria-label="Consultation and verification details">
          <div className="policy-col">
            <h3>Public Directory Listings</h3>
            <p>
              Doctor profiles reflect designations and hospital associations published in hospital
              advertisements and healthcare directories.
            </p>
          </div>
          <div className="policy-col">
            <h3>Confirm Timings Directly</h3>
            <p>
              Consultation schedules are not listed online—please call hospital reception to confirm
              availability before visiting.
            </p>
          </div>
          <div className="policy-col">
            <h3>Direct Hospital Enquiry</h3>
            <p>
              Reach our reception desk via telephone or email for any doctor-related consultation
              questions.
            </p>
          </div>
        </div>
      </FadeIn>

      {/* CTA Band */}
      <FadeIn>
        <div className="editorial-cta-band">
          <div>
            <h2>Enquire About Consultation Timings</h2>
            <p>Contact {HOSPITAL_INFO.name} by telephone or email to check doctor availability.</p>
          </div>
          <div className="editorial-cta-actions">
            <a href={HOSPITAL_INFO.contact.mobileHref} className="btn">
              <Phone size={18} aria-hidden="true" />
              <span>{HOSPITAL_INFO.contact.mobileDisplay}</span>
            </a>
            <a href={HOSPITAL_INFO.contact.emailHref} className="btn btn-secondary">
              <Mail size={18} aria-hidden="true" />
              <span>{HOSPITAL_INFO.contact.email}</span>
            </a>
          </div>
        </div>
      </FadeIn>
    </section>
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
  )
}
