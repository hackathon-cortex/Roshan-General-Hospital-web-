import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function CanonicalTag() {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    let pathname = location.pathname
    const hasTrailingSlash = pathname !== '/' && pathname.endsWith('/')

    if (hasTrailingSlash) {
      navigate(pathname.slice(0, -1), { replace: true })
      return
    }

    const origin = window.location.origin
    const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')
    const normalizedPath = pathname === '/' ? '' : pathname
    const canonicalUrl = `${origin}${base}${normalizedPath || '/'}`

    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.setAttribute('href', canonicalUrl)
  }, [location.pathname, navigate])

  return null
}
