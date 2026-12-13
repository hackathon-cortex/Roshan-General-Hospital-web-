import {
  Accessibility,
  Activity,
  Baby,
  Bone,
  Brain,
  ClipboardCheck,
  FlaskConical,
  Gauge,
  HeartHandshake,
  HeartPulse,
  ScanLine,
  Scissors,
  ShieldPlus,
  Stethoscope,
  MapPin,
  Waves,
  Wind,
} from 'lucide-react'

const ICON_MAP = {
  Accessibility,
  Activity,
  Baby,
  Bone,
  Brain,
  ClipboardCheck,
  FlaskConical,
  Gauge,
  HeartHandshake,
  HeartPulse,
  MapPin,
  ScanLine,
  Scissors,
  ShieldPlus,
  Stethoscope,
  Waves,
  Wind,
}

export default function HospitalIcon({ name, size = 24, strokeWidth = 1.9, className = '' }) {
  const IconComponent = ICON_MAP[name] || Stethoscope
  return <IconComponent size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />
}
