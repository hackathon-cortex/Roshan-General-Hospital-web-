export const FACILITIES_NOTICE = {
  title: 'Confirmation recommended before visiting',
  message:
    'Diagnostic equipment schedules, surgical readiness, and visiting therapy hours can vary. Please call hospital reception to confirm availability prior to your visit.',
}

export const DIAGNOSTIC_FACILITIES = [
  {
    id: 'xray',
    name: 'X-ray',
    category: 'Diagnostic imaging',
    iconName: 'ScanLine',
    tone: 'navy',
    description:
      'Radiographic imaging support for bone, chest, and routine clinical evaluation.',
    status: 'Call to confirm',
  },
  {
    id: 'sonography',
    name: 'Sonography',
    category: 'Diagnostic imaging',
    iconName: 'Waves',
    tone: 'navy',
    description:
      'Ultrasound imaging for abdominal, pelvic, and soft-tissue diagnostic assessment.',
    status: 'Call to confirm',
  },
  {
    id: 'ecg',
    name: 'ECG',
    category: 'Cardiac diagnostics',
    iconName: 'HeartPulse',
    tone: 'rose',
    description:
      'Electrocardiogram testing to help evaluate heart rhythm and cardiac electrical activity.',
    status: 'Call to confirm',
  },
  {
    id: 'laboratory-services',
    name: 'Laboratory Services',
    category: 'Pathology & testing',
    iconName: 'FlaskConical',
    tone: 'violet',
    description:
      'Routine clinical laboratory testing for blood counts and diagnostic sample analysis.',
    status: 'Call to confirm',
  },
  {
    id: 'nebulizer',
    name: 'Nebulizer',
    category: 'Respiratory support',
    iconName: 'Wind',
    tone: 'teal',
    description:
      'Respiratory nebulization care for patients requiring inhaled breathing therapy.',
    status: 'Call to confirm',
  },
  {
    id: 'central-oxygen',
    name: 'Central Oxygen',
    category: 'Clinical infrastructure',
    iconName: 'Gauge',
    tone: 'teal',
    description:
      'Centralized medical oxygen supply supporting inpatient and clinical care areas.',
    status: 'Call to confirm',
  },
]

export const SURGICAL_AND_THERAPY_SERVICES = [
  {
    id: 'appendicitis-surgery',
    name: 'Appendix surgery',
    category: 'Surgical procedure',
    iconName: 'Scissors',
    accent: 'amber',
    description:
      'Surgical evaluation and operative care for acute appendicitis under specialist guidance.',
    status: 'Call to confirm',
  },
  {
    id: 'hernia-surgery',
    name: 'Hernia repair',
    category: 'Surgical procedure',
    iconName: 'ShieldPlus',
    accent: 'green',
    description:
      'Planned surgical repair procedures for abdominal wall and inguinal hernias.',
    status: 'Call to confirm',
  },
  {
    id: 'gallbladder-surgery',
    name: 'Gallbladder surgery',
    category: 'Surgical procedure',
    iconName: 'Activity',
    accent: 'rose',
    description:
      'General surgical consultation and operative management for gallbladder conditions.',
    status: 'Call to confirm',
  },
  {
    id: 'physiotherapy',
    name: 'Physiotherapy and rehab',
    category: 'Rehabilitation & therapy',
    iconName: 'Accessibility',
    accent: 'teal',
    description:
      'Guided physical therapy and mobility rehabilitation to support recovery and joint function.',
    status: 'Call to confirm',
  },
]
