import { Compass, ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { FadeIn } from '../components/AnimatedSection'
import { LocationPinIllustration } from '../components/MedicalIllustration'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import { HOSPITAL_INFO } from '../data/hospital'

export default function Location() {
  return (
    <div>
      <PageHero
        title="Find Us"
        subtitle={`Silicon Avenue, ${HOSPITAL_INFO.landmark}, Saiyedwadi, ${HOSPITAL_INFO.locationShort}.`}
        action={{
          label: HOSPITAL_INFO.maps.label,
          href: HOSPITAL_INFO.maps.directionsUrl,
          external: true,
          icon: MapPin,
        }}
        illustration={<LocationPinIllustration />}
        chips={[HOSPITAL_INFO.landmark, `PIN: ${HOSPITAL_INFO.pinCode}`, HOSPITAL_INFO.locationShort]}
      />

      <div id="page-content">
        {/* Address & Reception Split (Slate-50 band) */}
        <section className="rgh-band rgh-band--slate" aria-label="Hospital address and reception">
          <div className="rgh-container">
            <SectionHeader
              title="Hospital address and reception"
              subtitle="Conveniently located opposite Gokul Tenament in Saiyedwadi, Vatva, Ahmedabad."
            />

            <div className="rgh-contact-split">
              <div className="rgh-reception-card" style={{ background: 'var(--slate-50)' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 16,
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    marginBottom: 20,
                  }}
                >
                  <div>
                    <div className="rgh-chip" style={{ marginBottom: 12 }}>
                      <Compass size={14} aria-hidden="true" />
                      <span>Landmark: {HOSPITAL_INFO.landmark}</span>
                    </div>
                    <h3 style={{ margin: '0 0 8px' }}>{HOSPITAL_INFO.name}</h3>
                    <p style={{ marginBottom: 4 }}>{HOSPITAL_INFO.address.line1}</p>
                    <p style={{ marginBottom: 4 }}>{HOSPITAL_INFO.address.line2}</p>
                    <p style={{ marginBottom: 0 }}>
                      Vatva, Ahmedabad, Gujarat, India — <strong>PIN: {HOSPITAL_INFO.pinCode}</strong>
                    </p>
                  </div>
                  <div style={{ maxWidth: 200 }}>
                    <LocationPinIllustration />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <a
                    href={HOSPITAL_INFO.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rgh-btn"
                  >
                    <MapPin size={17} aria-hidden="true" />
                    <span>{HOSPITAL_INFO.maps.label}</span>
                  </a>
                  <a
                    href={HOSPITAL_INFO.maps.searchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rgh-btn rgh-btn--outline"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    <span>Open map pin</span>
                  </a>
                </div>
              </div>

              <div className="rgh-reception-card">
                <h3 style={{ marginTop: 0 }}>Reception telephone and email</h3>
                <p>
                  Please call reception directly to confirm doctor consultation timings or request
                  route guidance before visiting.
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
                </div>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
                  <a href={HOSPITAL_INFO.contact.mobileHref} className="rgh-btn">
                    <Phone size={16} aria-hidden="true" />
                    <span>Call hospital</span>
                  </a>
                  <a href={HOSPITAL_INFO.contact.emailHref} className="rgh-btn rgh-btn--outline">
                    <Mail size={16} aria-hidden="true" />
                    <span>Send email</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Embedded Map (White band) */}
        <FadeIn>
          <section className="rgh-band rgh-band--white" aria-label="Map and directions">
            <div className="rgh-container">
              <SectionHeader
                title="Map and directions"
                subtitle={`${HOSPITAL_INFO.address.full} PIN: ${HOSPITAL_INFO.pinCode}.`}
              />

              <div className="rgh-map-frame">
                <iframe
                  src={HOSPITAL_INFO.maps.embedUrl}
                  width="100%"
                  height="460"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${HOSPITAL_INFO.name} — Vatva, Ahmedabad Location Map`}
                  aria-label={`Map showing ${HOSPITAL_INFO.name} at ${HOSPITAL_INFO.address.full}`}
                />
              </div>
            </div>
          </section>
        </FadeIn>
      </div>
    </div>
  )
}
