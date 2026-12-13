export default function SectionHeader({
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignClass = align === 'left' ? 'rgh-section-header--left' : 'rgh-section-header--center'

  return (
    <header className={`rgh-section-header ${alignClass} ${className}`.trim()}>
      <span className="rgh-section-marker" aria-hidden="true">
        <span className="rgh-dot-marker" />
        <span className="rgh-section-rule" />
      </span>
      <h2 className="rgh-section-title">{title}</h2>
      {subtitle && <p className="rgh-section-subtitle">{subtitle}</p>}
    </header>
  )
}
