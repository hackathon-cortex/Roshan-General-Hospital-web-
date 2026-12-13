export const FACILITIES_NOTICE = {
  title: 'Confirmation Required Before Visiting',
  message:
    'The diagnostic facilities, clinical support services, and surgical procedures listed below are based on historical hospital advertisements. All items require current confirmation from hospital management and are not guaranteed to be active at all times.',
}

export const DIAGNOSTIC_FACILITIES = [
  {
    id: 'xray',
    name: 'X-ray',
    category: 'Diagnostic Imaging',
    iconName: 'ScanLine',
    description:
      'Radiographic imaging service historically advertised for bone, chest, and diagnostic evaluation.',
    status: 'Confirm Current Availability',
  },
  {
    id: 'sonography',
    name: 'Sonography',
    category: 'Diagnostic Imaging',
    iconName: 'Waves',
    description:
      'Ultrasound imaging support historically listed for abdominal, pelvic, and soft-tissue assessment.',
    status: 'Confirm Current Availability',
  },
  {
    id: 'ecg',
    name: 'ECG',
    category: 'Cardiac Diagnostics',
    iconName: 'HeartPulse',
    description:
      'Electrocardiogram testing historically advertised to assist in evaluating heart rhythm and electrical activity.',
    status: 'Confirm Current Availability',
  },
  {
    id: 'laboratory-services',
    name: 'Laboratory Services',
    category: 'Pathology & Testing',
    iconName: 'FlaskConical',
    description:
      'Routine clinical laboratory testing support historically listed for blood and diagnostic sample analysis.',
    status: 'Confirm Current Availability',
  },
  {
    id: 'nebulizer',
    name: 'Nebulizer',
    category: 'Respiratory Support',
    iconName: 'Wind',
    description:
      'Respiratory nebulization support historically mentioned for patients needing inhaled medication therapy.',
    status: 'Confirm Current Availability',
  },
  {
    id: 'central-oxygen',
    name: 'Central Oxygen',
    category: 'Clinical Infrastructure',
    iconName: 'Gauge',
    description:
      'Centralized medical oxygen supply infrastructure referenced in historical hospital advertisements.',
    status: 'Confirm Current Availability',
  },
]

export const SURGICAL_AND_THERAPY_SERVICES = [
  {
    id: 'appendicitis-surgery',
    name: 'Appendicitis Surgery',
    category: 'Surgical Procedure',
    iconName: 'Scissors',
    description:
      'Surgical management of appendicitis referenced in historical hospital advertisements.',
    status: 'Confirm Current Availability',
  },
  {
    id: 'hernia-surgery',
    name: 'Hernia Surgery',
    category: 'Surgical Procedure',
    iconName: 'ShieldPlus',
    description:
      'Hernia repair procedures mentioned in historical hospital service listings.',
    status: 'Confirm Current Availability',
  },
  {
    id: 'gallbladder-surgery',
    name: 'Gallbladder Surgery',
    category: 'Surgical Procedure',
    iconName: 'Activity',
    description:
      'Gallbladder surgical procedures historically advertised as part of general surgical care.',
    status: 'Confirm Current Availability',
  },
  {
    id: 'physiotherapy',
    name: 'Physiotherapy',
    category: 'Rehabilitation & Therapy',
    iconName: 'Accessibility',
    description:
      'Physical therapy and mobility rehabilitation support listed in historical hospital advertisements.',
    status: 'Confirm Current Availability',
  },
]
