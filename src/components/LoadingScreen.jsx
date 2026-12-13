import { HOSPITAL_INFO } from '../data/hospital'

export default function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="loading-logo">
          <div className="medical-cross">
            <div className="cross-vertical"></div>
            <div className="cross-horizontal"></div>
          </div>
          <div className="pulse-ring"></div>
          <div className="pulse-ring pulse-ring-delay"></div>
        </div>

        <h1 className="loading-title">{HOSPITAL_INFO.name}</h1>
        <p className="loading-tagline">{HOSPITAL_INFO.locationShort}</p>

        <div className="loading-bar-container">
          <div className="loading-bar"></div>
        </div>

        <div className="loading-text">
          <span className="dot">.</span>
          <span className="dot">.</span>
          <span className="dot">.</span>
        </div>
      </div>

      <div className="loading-bg-decoration">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
        <div className="decoration-circle circle-3"></div>
      </div>
    </div>
  )
}
