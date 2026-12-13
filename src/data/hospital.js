export const HOSPITAL_INFO = {
  name: 'Roshan General Hospital',
  shortName: 'RGH',
  locationShort: 'Vatva, Ahmedabad',
  locationFull: 'Vatva, Ahmedabad, Gujarat, India',
  pinCode: '380050',
  landmark: 'Opposite Gokul Tenament',
  address: {
    line1: 'D-13 to D-18, Silicon Avenue,',
    line2: 'Opposite Gokul Tenament, Saiyedwadi,',
    line3: 'Vatva, Ahmedabad, Gujarat, India — 380050.',
    full: 'D-13 to D-18, Silicon Avenue, Opposite Gokul Tenament, Saiyedwadi, Vatva, Ahmedabad, Gujarat, India.',
  },
  contact: {
    mobileDisplay: '+91 94260 07281',
    mobileHref: 'tel:+919426007281',
    landlineDisplay: '079 2571 4528',
    landlineHref: 'tel:07925714528',
    email: 'roshanhospital@yahoo.com',
    emailHref: 'mailto:roshanhospital@yahoo.com',
  },
  maps: {
    searchUrl:
      'https://www.google.com/maps/search/?api=1&query=Roshan+General+Hospital%2C+D-13+to+D-18%2C+Silicon+Avenue%2C+Opposite+Gokul+Tenament%2C+Saiyedwadi%2C+Vatva%2C+Ahmedabad%2C+Gujarat+380050%2C+India',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Roshan+General+Hospital%2C+D-13+to+D-18%2C+Silicon+Avenue%2C+Opposite+Gokul+Tenament%2C+Saiyedwadi%2C+Vatva%2C+Ahmedabad%2C+Gujarat+380050%2C+India',
    embedUrl:
      'https://maps.google.com/maps?q=Roshan%20General%20Hospital%2C%20Silicon%20Avenue%2C%20Saiyedwadi%2C%20Vatva%2C%20Ahmedabad%2C%20Gujarat%20380050&t=&z=16&ie=UTF8&iwloc=&output=embed',
    label: 'Get Directions',
  },
  hero: {
    badge: 'HEALTHCARE IN VATVA, AHMEDABAD',
    headlineLine1: 'Your Health.',
    headlineLine2: 'Our Commitment.',
    headline: 'Healthcare With Care, Commitment & Compassion.',
    supportingText:
      'Dedicated to providing accessible medical care and healthcare services for individuals and families in Vatva, Ahmedabad.',
    primaryCta: 'Contact Hospital',
    secondaryCta: 'Explore Departments',
  },
  about: {
    title: 'About Roshan General Hospital',
    subtitle: 'Serving individuals and families in Saiyedwadi, Vatva, Ahmedabad, Gujarat.',
    overview: {
      heading: 'Hospital Overview',
      paragraphs: [
        'Roshan General Hospital is a healthcare facility located in Saiyedwadi, Vatva, Ahmedabad. The hospital is associated with medical professionals and healthcare services across general medicine and various medical specialities. Our aim is to make healthcare services accessible to the surrounding community.',
        'Positioned at Silicon Avenue opposite Gokul Tenament in Saiyedwadi, the hospital serves as a local point of care for residents seeking medical consultation and diagnostic support.',
      ],
    },
    approach: {
      heading: 'Our Approach to Healthcare',
      paragraphs: [
        'We focus on clear communication, attentive clinical assessment, and practical guidance so patients and their families can make informed decisions about their care.',
        'Consultations and clinical services are coordinated with medical professionals across general medicine and listed speciality areas, subject to current availability.',
      ],
    },
    commitment: {
      heading: 'Our Commitment to Patients',
      paragraphs: [
        'Every patient interaction is guided by respect, privacy, and clear information regarding consultations, diagnostic support, and available services.',
        'We encourage patients and visitors to contact the hospital reception directly to confirm doctor consultation timings and specific service availability before visiting.',
      ],
    },
    medicalServices: {
      heading: 'Medical Services',
      paragraphs: [
        'Historical hospital advertisements and public directory listings associate Roshan General Hospital with general medicine, orthopaedics, general surgery, gynaecology, paediatrics, and neurology, alongside diagnostic and supportive services.',
        'As service schedules and specialist availability can change over time, please verify current offerings directly with the hospital team.',
      ],
    },
    location: {
      heading: 'Hospital Location',
      description:
        'Conveniently situated in Saiyedwadi, Vatva, Ahmedabad, making it accessible for local residents and surrounding neighbourhoods.',
    },
    configurableNote:
      'Hospital details, history, management updates, and verified service schedules are maintained centrally and can be updated as confirmed by hospital management.',
  },
  whyChooseUs: {
    heading: 'Why Choose Roshan General Hospital',
    subtitle:
      'Focused on accessible, respectful healthcare support for individuals and families in Vatva and nearby areas.',
    items: [
      {
        number: '01',
        title: 'Patient-Focused Healthcare',
        description:
          'Attentive medical consultations that prioritize listening to patient concerns and explaining care steps clearly.',
        iconName: 'HeartHandshake',
      },
      {
        number: '02',
        title: 'Multiple Medical Specialities',
        description:
          'Directory-listed association across general medicine, surgery, paediatrics, gynaecology, orthopaedics, and neurology.',
        iconName: 'Stethoscope',
      },
      {
        number: '03',
        title: 'Accessible Location in Vatva',
        description:
          'Located at Silicon Avenue, Opposite Gokul Tenament, Saiyedwadi, Vatva, Ahmedabad for convenient community access.',
        iconName: 'MapPin',
      },
      {
        number: '04',
        title: 'Medical Consultation',
        description:
          'Direct telephone and in-person enquiry support to help patients check doctor consultation availability.',
        iconName: 'ClipboardCheck',
      },
      {
        number: '05',
        title: 'Diagnostic Service Information',
        description:
          'Transparent information on historically advertised diagnostic and clinical facilities with direct confirmation support.',
        iconName: 'Activity',
      },
    ],
  },
  footer: {
    shortIntro:
      'A community-focused healthcare facility in Saiyedwadi, Vatva, Ahmedabad, dedicated to accessible medical care and patient support.',
    copyrightHolder: 'Roshan General Hospital',
  },
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Departments', to: '/departments' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Location', to: '/location' },
  { label: 'Contact', to: '/contact' },
]
