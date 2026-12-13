export function HeroMedicalIllustration() {
  return (
    <div className="hero-illustration-stage">
      <svg
        viewBox="0 0 560 470"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hero-illustration-svg"
        role="img"
        aria-label="Layered medical vector illustration showing a stethoscope, anatomical heart silhouette, pulse waveform, and medical cross"
      >
        <defs>
          <linearGradient id="heroSoftPlane" x1="60" y1="30" x2="500" y2="430" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EAF3F8" />
            <stop offset="100%" stopColor="#DCEBF4" />
          </linearGradient>
          <linearGradient id="heroAccentArc" x1="120" y1="80" x2="440" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DCEBF4" />
            <stop offset="100%" stopColor="#A9C9DE" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        {/* Soft Organic Blue Backdrop Layers */}
        <path
          d="M95 102C130 42 228 24 316 38C414 54 494 118 504 214C514 312 444 416 334 434C218 452 94 398 58 296C26 206 58 164 95 102Z"
          fill="url(#heroSoftPlane)"
        />
        <path
          d="M148 110C205 64 310 68 386 118C460 166 476 266 426 340C374 416 260 420 176 374C96 330 92 156 148 110Z"
          fill="url(#heroAccentArc)"
        />

        {/* Subtle Architectural Calibration Rings */}
        <circle cx="286" cy="236" r="158" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.85" />
        <circle cx="286" cy="236" r="118" stroke="#A9C9DE" strokeWidth="1.25" strokeDasharray="5 6" />

        {/* Central White Clinical Plane */}
        <rect
          x="162"
          y="96"
          width="248"
          height="282"
          rx="28"
          fill="#FFFFFF"
          stroke="#A9C9DE"
          strokeWidth="1.5"
        />

        {/* Subtle Top Clinical Header Strip inside Illustration */}
        <rect x="186" y="120" width="94" height="10" rx="5" fill="#DCEBF4" />
        <rect x="186" y="138" width="58" height="7" rx="3.5" fill="#EAF3F8" />
        <circle cx="378" cy="129" r="7" fill="#62D98A" />
        <circle cx="378" cy="129" r="12" stroke="#62D98A" strokeOpacity="0.3" strokeWidth="2" />

        {/* Architectural Medical Cross Layer (Upper Left Offset) */}
        <g transform="translate(114, 152)">
          <rect
            x="0"
            y="0"
            width="84"
            height="84"
            rx="18"
            fill="#173B59"
          />
          <rect x="35" y="19" width="14" height="46" rx="3" fill="#FFFFFF" />
          <rect x="19" y="35" width="46" height="14" rx="3" fill="#FFFFFF" />
        </g>

        {/* Clean Anatomical Heart Contour + Vessels */}
        <g transform="translate(226, 158)">
          <path
            d="M66 32C66 18 76 8 88 8C98 8 106 14 108 24M52 34V12M38 38L28 18"
            stroke="#173B59"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M60 32C40 24 18 38 16 64C14 96 42 126 64 140C86 126 116 96 112 62C110 38 86 24 60 32Z"
            fill="#EAF3F8"
            stroke="#173B59"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M44 54C36 62 34 78 44 92M76 52C86 58 92 72 86 88"
            stroke="#A9C9DE"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Continuous Vital Waveform */}
          <path
            d="M8 82H38L48 62L60 100L72 56L84 82H118"
            stroke="#173B59"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="72" cy="56" r="4.5" fill="#62D98A" />
        </g>

        {/* Precision Stethoscope Curve Layered Below */}
        <g>
          <path
            d="M210 302C210 342 246 364 288 364C334 364 364 334 364 294V242"
            stroke="#173B59"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M348 206V230C348 242 356 248 364 248C372 248 380 242 380 230V206"
            stroke="#173B59"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="348" cy="204" r="3.5" fill="#173B59" />
          <circle cx="380" cy="204" r="3.5" fill="#173B59" />
          {/* Stethoscope Chestpiece */}
          <circle cx="210" cy="296" r="18" fill="#DCEBF4" stroke="#173B59" strokeWidth="2.2" />
          <circle cx="210" cy="296" r="7" fill="#FFFFFF" stroke="#173B59" strokeWidth="1.8" />
        </g>

        {/* Bottom Subtle Diagnostic Bars inside Clinical Frame */}
        <rect x="192" y="330" width="108" height="8" rx="4" fill="#DCEBF4" />
        <rect x="192" y="346" width="76" height="8" rx="4" fill="#EAF3F8" />
      </svg>

      {/* Restrained Floating Labels — Only Verified Hospital Concepts */}
      <div className="hero-float-pill hero-float-top">
        <span className="hero-float-dot" aria-hidden="true" />
        <span>General Healthcare</span>
      </div>

      <div className="hero-float-pill hero-float-mid">
        <span className="hero-float-dot" aria-hidden="true" />
        <span>Medical Services</span>
      </div>

      <div className="hero-float-pill hero-float-bottom">
        <span className="hero-float-dot" aria-hidden="true" />
        <span>Diagnostic Facilities</span>
      </div>
    </div>
  )
}

export function AboutHospitalIllustration() {
  return (
    <svg
      viewBox="0 0 520 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="about-illustration-svg"
      role="img"
      aria-label="Architectural medical illustration representing Roshan General Hospital care and facility structure"
    >
      {/* Organic Soft Blue Layers */}
      <path
        d="M54 220C54 114 140 42 262 42C384 42 468 116 468 220C468 326 380 388 260 388C142 388 54 328 54 220Z"
        fill="#EAF3F8"
      />
      <circle cx="348" cy="148" r="102" fill="#DCEBF4" />

      {/* Ground Plane */}
      <line x1="76" y1="336" x2="444" y2="336" stroke="#173B59" strokeWidth="2" strokeLinecap="round" />

      {/* Hospital Main Wing */}
      <rect
        x="118"
        y="128"
        width="232"
        height="208"
        rx="12"
        fill="#FFFFFF"
        stroke="#173B59"
        strokeWidth="2.2"
      />

      {/* Side Clinical Wing */}
      <rect
        x="332"
        y="184"
        width="86"
        height="152"
        rx="10"
        fill="#DCEBF4"
        stroke="#173B59"
        strokeWidth="2"
      />

      {/* Upper Cross Pavilion */}
      <rect x="192" y="88" width="84" height="40" rx="8" fill="#173B59" />
      <rect x="229" y="96" width="10" height="24" rx="2" fill="#FFFFFF" />
      <rect x="222" y="103" width="24" height="10" rx="2" fill="#FFFFFF" />

      {/* Architectural Window Grid */}
      <rect x="148" y="156" width="38" height="28" rx="4" fill="#EAF3F8" stroke="#A9C9DE" strokeWidth="1.5" />
      <rect x="200" y="156" width="38" height="28" rx="4" fill="#EAF3F8" stroke="#A9C9DE" strokeWidth="1.5" />
      <rect x="252" y="156" width="38" height="28" rx="4" fill="#EAF3F8" stroke="#A9C9DE" strokeWidth="1.5" />

      <rect x="148" y="204" width="38" height="28" rx="4" fill="#DCEBF4" stroke="#A9C9DE" strokeWidth="1.5" />
      <rect x="200" y="204" width="38" height="28" rx="4" fill="#DCEBF4" stroke="#A9C9DE" strokeWidth="1.5" />
      <rect x="252" y="204" width="38" height="28" rx="4" fill="#DCEBF4" stroke="#A9C9DE" strokeWidth="1.5" />

      {/* Side Wing Windows */}
      <rect x="354" y="208" width="42" height="22" rx="4" fill="#FFFFFF" stroke="#173B59" strokeWidth="1.5" />
      <rect x="354" y="246" width="42" height="22" rx="4" fill="#FFFFFF" stroke="#173B59" strokeWidth="1.5" />

      {/* Entrance Portico */}
      <rect x="184" y="264" width="100" height="72" rx="6" fill="#EAF3F8" stroke="#173B59" strokeWidth="2" />
      <line x1="234" y1="264" x2="234" y2="336" stroke="#173B59" strokeWidth="1.8" />
      <circle cx="298" cy="144" r="6" fill="#62D98A" />
    </svg>
  )
}

export function DepartmentIllustration({ id }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="vector-vignette-svg"
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="36" fill="#EAF3F8" />
      <circle cx="46" cy="34" r="24" fill="#DCEBF4" />

      {id === 'general-medicine' && (
        <g stroke="#173B59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M26 24V34C26 42 32 48 40 48C48 48 54 42 54 34V24" />
          <path d="M40 48V56C40 60 44 62 49 62C54 62 58 58 58 52V46" />
          <circle cx="58" cy="41" r="5" fill="#FFFFFF" />
          <circle cx="26" cy="22" r="2" fill="#173B59" />
          <circle cx="54" cy="22" r="2" fill="#173B59" />
          <circle cx="58" cy="41" r="2" fill="#62D98A" stroke="none" />
        </g>
      )}

      {id === 'orthopaedics' && (
        <g stroke="#173B59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M27 25C24 22 24 18 28 17C31 16 34 19 35 22L49 46C52 47 55 50 54 54C53 58 48 59 45 57C43 60 39 60 37 57C35 54 37 51 39 50L25 27C22 28 19 26 20 22C21 19 25 20 27 25Z"
            fill="#FFFFFF"
          />
          <circle cx="42" cy="39" r="5" fill="#62D98A" fillOpacity="0.4" stroke="#173B59" strokeWidth="1.5" />
        </g>
      )}

      {id === 'general-surgery' && (
        <g stroke="#173B59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="24" y="20" width="32" height="40" rx="8" fill="#FFFFFF" />
          <path d="M40 29V49M30 39H50" strokeWidth="2.4" />
          <circle cx="53" cy="24" r="4" fill="#62D98A" stroke="none" />
        </g>
      )}

      {id === 'gynaecology' && (
        <g stroke="#173B59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="40" cy="34" r="14" fill="#FFFFFF" />
          <path d="M40 48V62M33 56H47" />
          <path
            d="M34 34C34 30 37 28 40 31C43 28 46 30 46 34C46 38 40 42 40 42C40 42 34 38 34 34Z"
            fill="#DCEBF4"
          />
          <circle cx="40" cy="31" r="2.2" fill="#62D98A" stroke="none" />
        </g>
      )}

      {id === 'paediatrics' && (
        <g stroke="#173B59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="40" cy="34" r="13" fill="#FFFFFF" />
          <path d="M35 32C35 30 37 29 39 29M41 29C43 29 45 30 45 32" />
          <path d="M36 39C38 41 42 41 44 39" />
          <path d="M24 56C27 49 33 46 40 46C47 46 53 49 56 56" />
          <circle cx="54" cy="24" r="4" fill="#62D98A" stroke="none" />
        </g>
      )}

      {id === 'neurology' && (
        <g stroke="#173B59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M39 22C31 22 25 28 25 35C25 40 28 44 31 46V56H39V22Z"
            fill="#FFFFFF"
          />
          <path
            d="M41 22C49 22 55 28 55 35C55 40 52 44 49 46V56H41V22Z"
            fill="#FFFFFF"
          />
          <circle cx="33" cy="34" r="2" fill="#62D98A" stroke="none" />
          <circle cx="47" cy="34" r="2" fill="#62D98A" stroke="none" />
          <path d="M32 39C35 39 36 41 36 43M48 39C45 39 44 41 44 43" stroke="#A9C9DE" />
        </g>
      )}
    </svg>
  )
}

export function FacilityIllustration({ id }) {
  return (
    <svg
      viewBox="0 0 68 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="facility-vignette-svg"
      aria-hidden="true"
    >
      <rect x="6" y="6" width="56" height="56" rx="14" fill="#EAF3F8" />
      <circle cx="44" cy="24" r="14" fill="#DCEBF4" />

      {id === 'xray' && (
        <g stroke="#173B59" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="18" y="15" width="32" height="38" rx="4" fill="#FFFFFF" />
          <line x1="34" y1="22" x2="34" y2="45" />
          <path d="M25 27C28 25 31 25 34 26C37 25 40 25 43 27M25 33C28 31 31 31 34 32C37 31 40 31 43 33M26 39C29 37 31 37 34 38C37 37 39 37 42 39" />
          <circle cx="45" cy="20" r="2.5" fill="#62D98A" stroke="none" />
        </g>
      )}

      {id === 'sonography' && (
        <g stroke="#173B59" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="27" y="15" width="14" height="16" rx="4" fill="#FFFFFF" />
          <path d="M23 37C29 42 39 42 45 37" />
          <path d="M19 45C27 52 41 52 49 45" stroke="#A9C9DE" />
          <circle cx="34" cy="23" r="2.5" fill="#62D98A" stroke="none" />
        </g>
      )}

      {id === 'ecg' && (
        <g stroke="#173B59" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="14" y="18" width="40" height="30" rx="5" fill="#FFFFFF" />
          <path d="M18 35H26L30 25L35 43L39 30L43 35H50" />
          <circle cx="39" cy="30" r="2.5" fill="#62D98A" stroke="none" />
        </g>
      )}

      {id === 'laboratory-services' && (
        <g stroke="#173B59" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M28 16H40M31 16V27L21 47C20 49 21 52 24 52H44C47 52 48 49 47 47L37 27V16" fill="#FFFFFF" />
          <path d="M24 42H44" stroke="#62D98A" strokeWidth="2.4" />
        </g>
      )}

      {id === 'nebulizer' && (
        <g stroke="#173B59" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="28" width="20" height="22" rx="4" fill="#FFFFFF" />
          <path d="M30 28V20H42" />
          <path d="M46 18C49 18 51 20 51 23M46 25C48 25 49 27 49 29" stroke="#62D98A" strokeWidth="2.2" />
        </g>
      )}

      {id === 'central-oxygen' && (
        <g stroke="#173B59" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="26" y="24" width="16" height="28" rx="7" fill="#FFFFFF" />
          <path d="M34 24V17M30 17H38" />
          <circle cx="34" cy="37" r="5" fill="#DCEBF4" />
          <circle cx="34" cy="37" r="2" fill="#62D98A" stroke="none" />
        </g>
      )}

      {(id === 'appendicitis-surgery' ||
        id === 'hernia-surgery' ||
        id === 'gallbladder-surgery' ||
        id === 'physiotherapy') && (
        <g stroke="#173B59" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="18" y="18" width="32" height="32" rx="9" fill="#FFFFFF" />
          {id === 'physiotherapy' ? (
            <path d="M26 42L33 32L39 36L45 26" strokeWidth="2.2" />
          ) : (
            <path d="M34 25V43M25 34H43" strokeWidth="2.2" />
          )}
          <circle cx="44" cy="24" r="2.8" fill="#62D98A" stroke="none" />
        </g>
      )}
    </svg>
  )
}

export function LocationPinIllustration() {
  return (
    <svg
      viewBox="0 0 280 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="location-illustration-svg"
      role="img"
      aria-label="Vector map pin representing Roshan General Hospital in Vatva, Ahmedabad"
    >
      <rect x="12" y="14" width="256" height="172" rx="18" fill="#EAF3F8" stroke="#A9C9DE" strokeWidth="1.5" />
      <path d="M12 116C74 96 122 142 184 122C220 110 246 82 268 78" stroke="#FFFFFF" strokeWidth="10" />
      <path d="M98 14C104 68 124 128 158 186" stroke="#FFFFFF" strokeWidth="8" />
      <circle cx="148" cy="96" r="34" fill="#DCEBF4" />
      <path
        d="M148 44C128 44 112 60 112 80C112 108 148 144 148 144C148 144 184 108 184 80C184 60 168 44 148 44Z"
        fill="#173B59"
      />
      <rect x="144" y="64" width="8" height="26" rx="2" fill="#FFFFFF" />
      <rect x="135" y="73" width="26" height="8" rx="2" fill="#FFFFFF" />
      <circle cx="176" cy="54" r="6" fill="#62D98A" />
    </svg>
  )
}
