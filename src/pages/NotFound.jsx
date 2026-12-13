import { Link } from 'react-router-dom'
<<<<<<< HEAD
import SectionHeader from '../components/SectionHeader'

export default function NotFound() {
  return (
    <section className="rgh-band rgh-band--white" style={{ textAlign: 'center', padding: '88px 0' }}>
      <div className="rgh-container">
        <SectionHeader
          title="Page not found"
          subtitle="The page you are looking for does not exist or may have moved."
        />
        <Link className="rgh-btn" to="/">
          Return home
        </Link>
      </div>
=======

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center' }}>
      <h1>Page Not Found</h1>
      <p className="muted">The page you are looking for doesn’t exist.</p>
      <Link className="btn" to="/">
        Go Home
      </Link>
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
    </section>
  )
}
