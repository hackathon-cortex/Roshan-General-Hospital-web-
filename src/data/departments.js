export const DEPARTMENTS_NOTICE = {
  title: 'Availability confirmation',
  message:
    'Specialist consultation days and timings vary by department. Please call reception directly to confirm current schedule availability before visiting.',
}

export const DEPARTMENTS = [
  {
    id: 'general-medicine',
    slug: 'general-medicine',
    name: 'General Medicine',
    category: 'Medical',
    tone: 'navy',
    iconName: 'Stethoscope',
    shortDescription:
      'Primary adult medical evaluation, diagnosis, and ongoing management of common acute and chronic health conditions.',
    overviewDetails:
      'Covers general physician consultations, fever and infection assessment, routine health check-ups, and medical guidance for ongoing conditions. Please confirm daily consultation hours with hospital reception.',
    sourceNote: 'Available via general physician consultation at the hospital.',
  },
  {
    id: 'orthopaedics',
    slug: 'orthopaedics',
    name: 'Orthopaedics',
    category: 'Surgical',
    tone: 'amber',
    iconName: 'Bone',
    shortDescription:
      'Care focused on bones, joints, muscles, ligaments, and musculoskeletal injuries or mobility concerns.',
    overviewDetails:
      'Addresses joint pain, back and spine concerns, fractures, and musculoskeletal injury evaluation. Please call reception to confirm visiting orthopaedic specialist hours.',
    sourceNote: 'Visiting specialist schedule confirmed through reception.',
  },
  {
    id: 'general-surgery',
    slug: 'general-surgery',
    name: 'General Surgery',
    category: 'Surgical',
    tone: 'rose',
    iconName: 'Scissors',
    shortDescription:
      'Surgical evaluation and management of common abdominal and soft-tissue conditions.',
    overviewDetails:
      'Covers surgical consultations and procedures such as appendix surgery, hernia repair, and gallbladder care. Please confirm surgeon availability and facility readiness directly with reception.',
    sourceNote: 'Surgical consultation timings confirmed through reception.',
  },
  {
    id: 'gynaecology',
    slug: 'gynaecology',
    name: 'Gynaecology',
    category: 'Women and Child',
    tone: 'violet',
    iconName: 'HeartPulse',
    shortDescription:
      'Women’s reproductive health consultations, routine evaluations, and medical guidance across life stages.',
    overviewDetails:
      'Supports women’s health consultations, preventive guidance, and specialist assessment. Patients are advised to contact the hospital beforehand to confirm consultant timings.',
    sourceNote: 'Consultant schedule confirmed through reception.',
  },
  {
    id: 'paediatrics',
    slug: 'paediatrics',
    name: 'Paediatrics',
    category: 'Women and Child',
    tone: 'teal',
    iconName: 'Baby',
    shortDescription:
      'Medical care and health guidance tailored for infants, children, and adolescents.',
    overviewDetails:
      'Focuses on childhood illnesses, growth monitoring, and general paediatric consultations. Please confirm current paediatric consultation timings directly with the hospital desk.',
    sourceNote: 'Paediatric consultation timings confirmed through reception.',
  },
  {
    id: 'neurology',
    slug: 'neurology',
    name: 'Neurology',
    category: 'Medical',
    tone: 'green',
    iconName: 'Brain',
    shortDescription:
      'Evaluation and medical guidance for conditions affecting the brain, spine, and nervous system.',
    overviewDetails:
      'Provides neurological consultation enquiries for headaches, nerve symptoms, and chronic neurological conditions. Please verify visiting specialist availability in advance.',
    sourceNote: 'Visiting specialist schedule confirmed through reception.',
  },
]
