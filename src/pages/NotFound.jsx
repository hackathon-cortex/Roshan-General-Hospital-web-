import { Link } from 'react-router-dom'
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
    </section>
  )
}
