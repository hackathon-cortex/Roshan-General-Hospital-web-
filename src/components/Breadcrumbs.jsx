import { Link, useLocation } from 'react-router-dom'

export default function Breadcrumbs() {
  const location = useLocation()
  if (location.pathname === '/') return null

  const pathnames = location.pathname.split('/').filter(Boolean)

  const getBreadcrumbName = (name) => {
    const mapping = {
      about: 'About Us',
      departments: 'Departments',
      services: 'Departments',
      doctors: 'Doctors',
      facilities: 'Facilities',
      location: 'Location',
      contact: 'Contact',
      'terms-and-conditions': 'Terms & Conditions',
      'privacy-policy': 'Privacy Policy',
    }
    return mapping[name] || name
  }

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`
        const isLast = index === pathnames.length - 1
        const displayName = getBreadcrumbName(name)

        return (
          <span key={name}>
            <span aria-hidden="true"> / </span>
            {isLast ? (
              <span aria-current="page">{displayName}</span>
            ) : (
              <Link to={routeTo}>{displayName}</Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}
