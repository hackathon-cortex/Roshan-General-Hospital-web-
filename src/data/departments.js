export const DEPARTMENTS_NOTICE = {
  title: 'Availability & Verification Notice',
  message:
    'The medical specialities listed below are compiled from historical hospital advertisements and public directory listings. Specialist availability and consultation schedules are subject to current confirmation—please contact the hospital directly before planning a visit.',
}

export const DEPARTMENTS = [
  {
    id: 'general-medicine',
    slug: 'general-medicine',
    name: 'General Medicine',
    iconName: 'Stethoscope',
    shortDescription:
      'Primary adult medical evaluation, diagnosis, and ongoing management of common acute and chronic health conditions.',
    overviewDetails:
      'Covers general physician consultations, fever and infection assessment, routine health check-ups, and medical guidance for ongoing conditions. Please confirm daily consultation hours with hospital reception.',
    verificationStatus: 'Requires Current Schedule Confirmation',
    sourceNote: 'Mentioned in historical hospital listings and directory records.',
  },
  {
    id: 'orthopaedics',
    slug: 'orthopaedics',
    name: 'Orthopaedics',
    iconName: 'Bone',
    shortDescription:
      'Care focused on bones, joints, muscles, ligaments, and musculoskeletal injuries or mobility concerns.',
    overviewDetails:
      'Historically listed speciality addressing musculoskeletal pain, joint conditions, and bone injury evaluation. Visiting specialist availability should be confirmed by calling the hospital.',
    verificationStatus: 'Requires Current Confirmation',
    sourceNote: 'Mentioned in historical hospital advertisements.',
  },
  {
    id: 'general-surgery',
    slug: 'general-surgery',
    name: 'General Surgery',
    iconName: 'Scissors',
    shortDescription:
      'Surgical evaluation and management of common abdominal and soft-tissue conditions.',
    overviewDetails:
      'Historically advertised surgical services have included procedures such as appendicitis, hernia, and gallbladder surgeries. Surgical consultation availability and facility readiness must be confirmed directly with the hospital.',
    verificationStatus: 'Requires Current Confirmation',
    sourceNote: 'Mentioned in historical hospital advertisements.',
  },
  {
    id: 'gynaecology',
    slug: 'gynaecology',
    name: 'Gynaecology',
    iconName: 'HeartPulse',
    shortDescription:
      'Women’s reproductive health consultations, routine evaluations, and medical guidance across life stages.',
    overviewDetails:
      'Listed in historical hospital references for women’s healthcare consultations. Patients are advised to contact the hospital beforehand to confirm consultant availability.',
    verificationStatus: 'Requires Current Confirmation',
    sourceNote: 'Mentioned in historical hospital listings.',
  },
  {
    id: 'paediatrics',
    slug: 'paediatrics',
    name: 'Paediatrics',
    iconName: 'Baby',
    shortDescription:
      'Medical care and health guidance tailored for infants, children, and adolescents.',
    overviewDetails:
      'Focuses on childhood illnesses, growth monitoring, and general paediatric consultations. Please confirm current paediatric consultation timings directly with the hospital desk.',
    verificationStatus: 'Requires Current Confirmation',
    sourceNote: 'Mentioned in historical hospital and online directory listings.',
  },
  {
    id: 'neurology',
    slug: 'neurology',
    name: 'Neurology',
    iconName: 'Brain',
    shortDescription:
      'Evaluation and medical guidance for conditions affecting the brain, spine, and nervous system.',
    overviewDetails:
      'Listed in historical hospital references for neurological consultation enquiries. Availability of visiting or consulting specialists should be verified with the hospital in advance.',
    verificationStatus: 'Requires Current Confirmation',
    sourceNote: 'Mentioned in historical hospital listings.',
  },
]
