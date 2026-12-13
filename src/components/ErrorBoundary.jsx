import { Component } from 'react'
import { HOSPITAL_INFO } from '../data/hospital'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
    this.setState({ error, errorInfo })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            background: '#173B59',
            color: '#FFFFFF',
          }}
        >
          <div
            style={{
              maxWidth: '600px',
              textAlign: 'center',
              background: 'rgba(255, 255, 255, 0.1)',
              padding: '40px',
              borderRadius: '12px',
              backdropFilter: 'blur(10px)',
            }}
          >
            <h1 style={{ fontSize: '2rem', marginBottom: '20px', color: 'white' }}>
              Something went wrong
            </h1>
            <p style={{ marginBottom: '30px', opacity: 0.9 }}>
              We apologize for the inconvenience. Please reload the page or contact{' '}
              {HOSPITAL_INFO.name} at {HOSPITAL_INFO.contact.mobileDisplay}.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                background: '#FFFFFF',
                color: '#173B59',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              Reload Page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
