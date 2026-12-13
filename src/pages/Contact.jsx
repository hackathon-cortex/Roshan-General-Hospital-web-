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

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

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
  )
}
