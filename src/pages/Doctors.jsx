import { Link } from 'react-router-dom'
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
  )
}
