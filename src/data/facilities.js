export const FACILITIES_NOTICE = {
<<<<<<< HEAD
  title: 'Confirmation recommended before visiting',
  message:
    'Diagnostic equipment schedules, surgical readiness, and visiting therapy hours can vary. Please call hospital reception to confirm availability prior to your visit.',
=======
  title: 'Confirmation Required Before Visiting',
  message:
    'The diagnostic facilities, clinical support services, and surgical procedures listed below are based on historical hospital advertisements. All items require current confirmation from hospital management and are not guaranteed to be active at all times.',
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
}

export const DIAGNOSTIC_FACILITIES = [
  {
    id: 'xray',
    name: 'X-ray',
<<<<<<< HEAD
    category: 'Diagnostic imaging',
    iconName: 'ScanLine',
    tone: 'navy',
    description:
      'Radiographic imaging support for bone, chest, and routine clinical evaluation.',
    status: 'Call to confirm',
=======
    category: 'Diagnostic Imaging',
    iconName: 'ScanLine',
    description:
      'Radiographic imaging service historically advertised for bone, chest, and diagnostic evaluation.',
    status: 'Confirm Current Availability',
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
  },
  {
    id: 'sonography',
    name: 'Sonography',
<<<<<<< HEAD
    category: 'Diagnostic imaging',
    iconName: 'Waves',
    tone: 'navy',
    description:
      'Ultrasound imaging for abdominal, pelvic, and soft-tissue diagnostic assessment.',
    status: 'Call to confirm',
=======
    category: 'Diagnostic Imaging',
    iconName: 'Waves',
    description:
      'Ultrasound imaging support historically listed for abdominal, pelvic, and soft-tissue assessment.',
    status: 'Confirm Current Availability',
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
  },
  {
    id: 'ecg',
    name: 'ECG',
<<<<<<< HEAD
    category: 'Cardiac diagnostics',
    iconName: 'HeartPulse',
    tone: 'rose',
    description:
      'Electrocardiogram testing to help evaluate heart rhythm and cardiac electrical activity.',
    status: 'Call to confirm',
=======
    category: 'Cardiac Diagnostics',
    iconName: 'HeartPulse',
    description:
      'Electrocardiogram testing historically advertised to assist in evaluating heart rhythm and electrical activity.',
    status: 'Confirm Current Availability',
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
  },
  {
    id: 'laboratory-services',
    name: 'Laboratory Services',
<<<<<<< HEAD
    category: 'Pathology & testing',
    iconName: 'FlaskConical',
    tone: 'violet',
    description:
      'Routine clinical laboratory testing for blood counts and diagnostic sample analysis.',
    status: 'Call to confirm',
=======
    category: 'Pathology & Testing',
    iconName: 'FlaskConical',
    description:
      'Routine clinical laboratory testing support historically listed for blood and diagnostic sample analysis.',
    status: 'Confirm Current Availability',
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
  },
  {
    id: 'nebulizer',
    name: 'Nebulizer',
<<<<<<< HEAD
    category: 'Respiratory support',
    iconName: 'Wind',
    tone: 'teal',
    description:
      'Respiratory nebulization care for patients requiring inhaled breathing therapy.',
    status: 'Call to confirm',
=======
    category: 'Respiratory Support',
    iconName: 'Wind',
    description:
      'Respiratory nebulization support historically mentioned for patients needing inhaled medication therapy.',
    status: 'Confirm Current Availability',
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
  },
  {
    id: 'central-oxygen',
    name: 'Central Oxygen',
<<<<<<< HEAD
    category: 'Clinical infrastructure',
    iconName: 'Gauge',
    tone: 'teal',
    description:
      'Centralized medical oxygen supply supporting inpatient and clinical care areas.',
    status: 'Call to confirm',
=======
    category: 'Clinical Infrastructure',
    iconName: 'Gauge',
    description:
      'Centralized medical oxygen supply infrastructure referenced in historical hospital advertisements.',
    status: 'Confirm Current Availability',
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
  },
]

export const SURGICAL_AND_THERAPY_SERVICES = [
  {
    id: 'appendicitis-surgery',
<<<<<<< HEAD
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
=======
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
>>>>>>> 516efb8f6ec2e00b67828b8d552456f506ebb510
  },
]
