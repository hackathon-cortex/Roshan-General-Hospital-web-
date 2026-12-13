<<<<<<< HEAD
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
import { LocationPinIllustration } from '../components/MedicalIllustration'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import { useToast } from '../components/toastContext'
import { DEPARTMENTS } from '../data/departments'
import { HOSPITAL_INFO } from '../data/hospital'

const QUICK_WHATSAPP_HREF =
  'https://wa.me/919426007281?text=' +
  encodeURIComponent(
    'Hello Roshan General Hospital, I would like to enquire about consultation timings.'
  )

export default function Contact() {
  const toast = useToast()
  const [searchParams] = useSearchParams()
  const initialDept = searchParams.get('dept') || 'General Enquiry'

  const [formData, setFormData] = useState({
    department: initialDept,
    preferredDate: '',
    name: '',
    phone: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)

  useEffect(() => {
    const deptParam = searchParams.get('dept')
    if (deptParam) {
      setFormData((prev) => ({ ...prev, department: deptParam }))
    }
  }, [searchParams])
=======
import { useState } from 'react'
import { Info, Mail, MapPin, Phone, Send } from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
import { useToast } from '../components/toastContext'
import { HOSPITAL_INFO } from '../data/hospital'

export default function Contact() {
  const toast = useToast()
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [demoPreview, setDemoPreview] = useState(null)
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

<<<<<<< HEAD
  const buildWhatsAppHref = (data) => {
    const lines = [
      `Hello ${HOSPITAL_INFO.name},`,
      `Department: ${data.department || 'General Enquiry'}`,
      data.preferredDate ? `Preferred date: ${data.preferredDate}` : null,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Message: ${data.message}`,
    ].filter(Boolean)
    return `https://wa.me/919426007281?text=${encodeURIComponent(lines.join('\n'))}`
  }

  const buildMailtoHref = () => {
    if (!submittedData) return HOSPITAL_INFO.contact.emailHref
    const subject = encodeURIComponent(
      `Enquiry (${submittedData.department}) from ${submittedData.name}`
    )
    const body = encodeURIComponent(
      `Department: ${submittedData.department}\nPreferred date: ${
        submittedData.preferredDate || 'Not specified'
      }\nName: ${submittedData.name}\nPhone: ${submittedData.phone}\n\nMessage:\n${
        submittedData.message
      }`
    )
    return `${HOSPITAL_INFO.contact.emailHref}?subject=${subject}&body=${body}`
  }

=======
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = {}
    const digitsOnly = formData.phone.replace(/\D/g, '')

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).'
    }
    if (!formData.phone.trim() || digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid 10 to 15 digit phone number.'
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter your message (at least 10 characters).'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      toast.error('Please review the highlighted fields.')
      return
    }

<<<<<<< HEAD
    const cleaned = {
      department: formData.department || 'General Enquiry',
      preferredDate: formData.preferredDate,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
    }

    setErrors({})
    setSubmittedData(cleaned)
    window.open(buildWhatsAppHref(cleaned), '_blank', 'noopener,noreferrer')
    toast.success('Enquiry prepared and opened in WhatsApp reception chat.')
  }

  return (
    <div>
      <PageHero
        title={`Contact ${HOSPITAL_INFO.name}`}
        subtitle="Call reception, message on WhatsApp, get directions, or send an appointment enquiry."
        primaryAction={{ label: 'Book appointment', href: '#enquiry-form' }}
        action={{
          label: 'Call reception',
          href: HOSPITAL_INFO.contact.mobileHref,
          icon: Phone,
        }}
        illustration={<LocationPinIllustration />}
        chips={[
          HOSPITAL_INFO.contact.mobileDisplay,
          'WhatsApp Desk',
          HOSPITAL_INFO.contact.landlineDisplay,
        ]}
      />

      <div id="page-content">
        {/* 3 Action Cards in a Row (Slate-50 band) */}
        <section className="rgh-band rgh-band--slate" aria-label="Quick contact options">
          <div className="rgh-container">
            <SectionHeader
              title="Quick contact options"
              subtitle="Reach our Saiyedwadi, Vatva reception desk directly through your preferred channel."
            />

            <div className="rgh-action-cards-row">
              <a href={HOSPITAL_INFO.contact.mobileHref} className="rgh-action-card rgh-tone-blue">
                <span className="rgh-highlight-icon" aria-hidden="true">
                  <Phone size={25} />
                </span>
                <h3>Call reception</h3>
                <p>
                  Mobile: <strong>{HOSPITAL_INFO.contact.mobileDisplay}</strong>
                  <br />
                  Landline: {HOSPITAL_INFO.contact.landlineDisplay}
                </p>
                <span className="rgh-inline-link">Tap to call now →</span>
              </a>

              <a
                href={QUICK_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="rgh-action-card rgh-tone-teal"
              >
                <span className="rgh-highlight-icon" aria-hidden="true">
                  <MessageCircle size={25} />
                </span>
                <h3>WhatsApp chat</h3>
                <p>
                  Message reception directly at{' '}
                  <strong>{HOSPITAL_INFO.contact.mobileDisplay}</strong> for OPD timings and
                  enquiries.
                </p>
                <span className="rgh-inline-link">Open WhatsApp →</span>
              </a>

              <a
                href={HOSPITAL_INFO.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rgh-action-card rgh-tone-amber"
              >
                <span className="rgh-highlight-icon" aria-hidden="true">
                  <MapPin size={25} />
                </span>
                <h3>Get directions</h3>
                <p>
                  Silicon Avenue, {HOSPITAL_INFO.landmark}, Saiyedwadi, Vatva, Ahmedabad.
                </p>
                <span className="rgh-inline-link">Open Google Maps →</span>
              </a>
            </div>
          </div>
        </section>

        {/* Split Section: Left = Reception Details, Right = Clean Enquiry Form (White band) */}
        <FadeIn>
          <section className="rgh-band rgh-band--white" aria-label="Reception details and enquiry form">
            <div className="rgh-container">
              <SectionHeader
                title="Reception details and enquiry"
                subtitle="Confirm consultation schedules by phone or send a pre-filled appointment request on WhatsApp."
              />

              <div className="rgh-contact-split">
                {/* Left: Reception Details */}
                <div className="rgh-reception-card">
                  <h3 style={{ marginTop: 0 }}>Reception desk details</h3>
                  <p>
                    Contact our reception team directly before visiting to confirm doctor OPD
                    timings and diagnostic availability.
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
                          <strong>{HOSPITAL_INFO.name}</strong>
                          <br />
                          {HOSPITAL_INFO.address.line1} {HOSPITAL_INFO.address.line2}{' '}
                          {HOSPITAL_INFO.address.line3}
                        </div>
                      </div>
                    </div>

                    <div className="rgh-reception-row">
                      <span className="rgh-reception-icon" aria-hidden="true">
                        <Clock size={18} />
                      </span>
                      <div>
                        <span className="rgh-reception-label">Visiting hours</span>
                        <div className="rgh-reception-value">Call to confirm</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Clean Enquiry Form */}
                <div id="enquiry-form" className="rgh-form-card">
                  <h3 style={{ marginTop: 0 }}>Appointment &amp; general enquiry</h3>
                  <p style={{ marginBottom: 22 }}>
                    Complete the form below to open a pre-filled WhatsApp message to hospital
                    reception, or choose email after submitting.
                  </p>

                  <form onSubmit={handleSubmit} noValidate>
                    <div className="rgh-form-grid">
                      <div className="rgh-form-group">
                        <label htmlFor="contact-department">Department</label>
                        <select
                          id="contact-department"
                          name="department"
                          value={formData.department}
                          onChange={handleChange}
                        >
                          <option value="General Enquiry">General Enquiry</option>
                          {DEPARTMENTS.map((dept) => (
                            <option key={dept.id} value={dept.name}>
                              {dept.name}
                            </option>
                          ))}
                          <option value="Diagnostics & Lab">Diagnostics &amp; Lab</option>
                          <option value="Physiotherapy">Physiotherapy</option>
                        </select>
                      </div>

                      <div className="rgh-form-group">
                        <label htmlFor="contact-date">Preferred date</label>
                        <input
                          type="date"
                          id="contact-date"
                          name="preferredDate"
                          value={formData.preferredDate}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="rgh-form-grid">
                      <div className="rgh-form-group">
                        <label htmlFor="contact-name">Full name *</label>
                        <input
                          type="text"
                          id="contact-name"
                          name="name"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={handleChange}
                          aria-required="true"
                          aria-invalid={Boolean(errors.name)}
                        />
                        {errors.name && (
                          <span className="form-error-msg" role="alert">
                            {errors.name}
                          </span>
                        )}
                      </div>

                      <div className="rgh-form-group">
                        <label htmlFor="contact-phone">Phone number *</label>
                        <input
                          type="tel"
                          id="contact-phone"
                          name="phone"
                          placeholder="Enter 10-digit phone number"
                          value={formData.phone}
                          onChange={handleChange}
                          aria-required="true"
                          aria-invalid={Boolean(errors.phone)}
                        />
                        {errors.phone && (
                          <span className="form-error-msg" role="alert">
                            {errors.phone}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="rgh-form-group">
                      <label htmlFor="contact-message">Enquiry message *</label>
                      <textarea
                        id="contact-message"
                        name="message"
                        placeholder="Describe your consultation or schedule question"
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        aria-required="true"
                        aria-invalid={Boolean(errors.message)}
                      />
                      {errors.message && (
                        <span className="form-error-msg" role="alert">
                          {errors.message}
                        </span>
                      )}
                    </div>

                    <button type="submit" className="rgh-btn rgh-btn--lg">
                      <Send size={17} aria-hidden="true" />
                      <span>Send enquiry via WhatsApp</span>
                    </button>

                    {submittedData && (
                      <div className="rgh-form-submit-box" role="status" aria-live="polite">
                        <strong style={{ display: 'block', marginBottom: 6 }}>
                          Your enquiry is ready for {HOSPITAL_INFO.name}
                        </strong>
                        <p style={{ marginBottom: 14, fontSize: '0.94rem' }}>
                          WhatsApp click-to-chat has been prepared with your details. You can also
                          send it by email or call reception directly.
                        </p>
                        <div
                          style={{
                            display: 'flex',
                            gap: 10,
                            flexWrap: 'wrap',
                            alignItems: 'center',
                          }}
                        >
                          <a
                            href={buildWhatsAppHref(submittedData)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rgh-btn rgh-btn--sm"
                          >
                            <MessageCircle size={16} aria-hidden="true" />
                            <span>Open WhatsApp chat</span>
                          </a>
                          <a
                            href={buildMailtoHref()}
                            className="rgh-inline-link"
                            style={{ padding: '6px 10px' }}
                          >
                            <Mail size={16} aria-hidden="true" />
                            <span>Send by email</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </section>
        </FadeIn>

        {/* Embedded Google Map in Rounded Frame (Slate-50 band) */}
        <FadeIn>
          <section className="rgh-band rgh-band--slate" aria-label="Hospital map">
            <div className="rgh-container">
              <SectionHeader
                title="Find us on the map"
                subtitle={`${HOSPITAL_INFO.address.full} PIN: ${HOSPITAL_INFO.pinCode}.`}
              />

              <div className="rgh-map-frame">
                <iframe
                  src={HOSPITAL_INFO.maps.embedUrl}
                  width="100%"
                  height="430"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${HOSPITAL_INFO.name} — Vatva, Ahmedabad Map`}
                  aria-label={`Map showing ${HOSPITAL_INFO.name} in Vatva, Ahmedabad`}
                />
              </div>
            </div>
          </section>
        </FadeIn>
      </div>
    </div>
=======
    setErrors({})
    setDemoPreview({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
    })
    toast.info(
      'Demo mode: Online submission is not connected to a server. Use Call or Email below to reach the hospital.',
      5500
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
    <section className="section">
      {/* Editorial Header */}
      <div className="editorial-page-header">
        <span className="editorial-eyebrow">
          <span className="editorial-dot" aria-hidden="true" />
          {HOSPITAL_INFO.locationFull}
        </span>
        <h1>Contact {HOSPITAL_INFO.name}</h1>
        <p className="editorial-page-lead">
          Reach hospital reception directly by mobile, landline, or email, or prepare an enquiry
          using the form below.
        </p>
      </div>

      {/* Split Direct Channels + Enquiry Form */}
      <div className="contact-split-layout">
        <div>
          <h2 className="section-heading">Direct Contact Channels</h2>
          <p style={{ margin: '0 0 20px' }}>
            For immediate assistance or to verify doctor schedules and facility availability, please
            call or email reception directly.
          </p>

          <div className="contact-channel-list">
            <div className="contact-channel-item">
              <Phone size={20} className="contact-channel-icon" aria-hidden="true" />
              <div>
                <h3>Mobile</h3>
                <a href={HOSPITAL_INFO.contact.mobileHref} className="contact-channel-primary">
                  {HOSPITAL_INFO.contact.mobileDisplay}
                </a>
                <p>Primary reception contact number</p>
              </div>
            </div>

            <div className="contact-channel-item">
              <Phone size={20} className="contact-channel-icon" aria-hidden="true" />
              <div>
                <h3>Landline</h3>
                <a href={HOSPITAL_INFO.contact.landlineHref} className="contact-channel-primary">
                  {HOSPITAL_INFO.contact.landlineDisplay}
                </a>
                <p>Hospital telephone desk</p>
              </div>
            </div>

            <div className="contact-channel-item">
              <Mail size={20} className="contact-channel-icon" aria-hidden="true" />
              <div>
                <h3>Email</h3>
                <a href={HOSPITAL_INFO.contact.emailHref} className="contact-channel-primary">
                  {HOSPITAL_INFO.contact.email}
                </a>
                <p>General hospital enquiries</p>
              </div>
            </div>

            <div className="contact-channel-item">
              <MapPin size={20} className="contact-channel-icon" aria-hidden="true" />
              <div>
                <h3>Address</h3>
                <p style={{ color: 'var(--color-deep-blue)', marginBottom: 8 }}>
                  <strong>{HOSPITAL_INFO.name}</strong>
                  <br />
                  {HOSPITAL_INFO.address.line1} {HOSPITAL_INFO.address.line2}{' '}
                  {HOSPITAL_INFO.address.line3}
                </p>
                <a
                  href={HOSPITAL_INFO.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-inline-link"
                >
                  {HOSPITAL_INFO.maps.label} on Google Maps
                </a>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: 24 }}>
            <a href={HOSPITAL_INFO.contact.mobileHref} className="btn">
              <Phone size={16} aria-hidden="true" />
              <span>Call Mobile</span>
            </a>
            <a href={HOSPITAL_INFO.contact.emailHref} className="btn btn-secondary">
              <Mail size={16} aria-hidden="true" />
              <span>Send Email</span>
            </a>
          </div>
        </div>

        <FadeIn>
          <div id="enquiry-form" className="contact-form-panel">
            <h2 style={{ margin: '0 0 8px', fontSize: '1.48rem' }}>Contact Enquiry Form</h2>
            <p style={{ margin: '0 0 18px' }}>Prepare your message for our reception team.</p>

            <div className="notice-callout" style={{ marginBottom: 22 }}>
              <Info size={18} aria-hidden="true" />
              <span>
                <strong>Demo / Preview Notice:</strong> No backend server is connected to this
                static website, so submitting this form does not automatically send a message. After
                validation, you can open a pre-filled email or call the hospital directly.
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="contact-form-grid">
                <div className="contact-form-group" style={{ marginBottom: 16 }}>
                  <label htmlFor="contact-name" className="field-label">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && (
                    <span className="form-error-msg" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="contact-form-group" style={{ marginBottom: 16 }}>
                  <label htmlFor="contact-phone" className="field-label">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    name="phone"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && (
                    <span className="form-error-msg" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="contact-form-group" style={{ marginBottom: 20 }}>
                <label htmlFor="contact-message" className="field-label">
                  Enquiry Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your enquiry message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  aria-required="true"
                  aria-invalid={Boolean(errors.message)}
                ></textarea>
                {errors.message && (
                  <span className="form-error-msg" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <button type="submit" className="btn btn-large">
                <Send size={17} aria-hidden="true" />
                <span>Prepare Enquiry (Demo Mode)</span>
              </button>

              {demoPreview && (
                <div className="demo-submit-box" role="status" aria-live="polite">
                  <h4>Form Validated — Demo Mode (Not Sent Automatically)</h4>
                  <p style={{ margin: 0 }}>
                    No backend server is connected. Choose an option below to send your enquiry
                    directly to {HOSPITAL_INFO.name}:
                  </p>
                  <div className="demo-submit-actions">
                    <a href={buildMailtoHref()} className="btn" style={{ padding: '10px 18px' }}>
                      <Mail size={16} aria-hidden="true" />
                      <span>Open in Email App</span>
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
            </form>
          </div>
        </FadeIn>
      </div>
    </section>
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
  )
}
