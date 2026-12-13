import { HOSPITAL_INFO } from './hospital'

export const termsAndConditions = {
  title: 'Terms & Conditions',
  lastUpdated: 'December 2026',
  sections: [
    {
      heading: '1. Acceptance of Terms',
      paragraphs: [
        `Welcome to ${HOSPITAL_INFO.name} ("Hospital," "we," "our," or "us"). By accessing or using our website, you agree to comply with and be bound by these Terms & Conditions. If you do not agree with these terms, please discontinue use of the website.`,
      ],
    },
    {
      heading: '2. Website Purpose',
      paragraphs: ['The information provided on this website is intended for:'],
      list: [
        'General healthcare awareness and hospital overview',
        'Information about historically listed hospital departments and facilities',
        'Direct hospital contact details and location directions',
        'General public enquiries',
      ],
      afterList: ['This website does not establish a doctor-patient relationship.'],
    },
    {
      heading: '3. Medical Disclaimer',
      paragraphs: [
        'The content available on this website is provided for general informational purposes only and should not be considered medical advice, diagnosis, or treatment.',
        'Users should always consult qualified healthcare professionals for medical concerns. In case of an urgent medical need, please seek immediate medical attention from an appropriate emergency medical service.',
      ],
    },
    {
      heading: '4. Verification of Services and Schedules',
      paragraphs: [
        'Information regarding medical specialities, diagnostic facilities, surgical procedures, and associated doctors is subject to periodic updates and current hospital confirmation.',
        'Visitors should contact the hospital directly by telephone before visiting to confirm doctor consultation timings and specific service availability.',
      ],
    },
    {
      heading: '5. User Responsibilities',
      paragraphs: ['By using this website, you agree:'],
      list: [
        'To provide accurate information when making enquiries',
        'Not to misuse website services',
        'Not to upload harmful, unlawful, or malicious content',
        'Not to attempt unauthorized access to hospital systems',
      ],
    },
    {
      heading: '6. Third-Party Links',
      paragraphs: [
        'The website may contain links to third-party services such as mapping providers for user convenience.',
        `${HOSPITAL_INFO.name} does not control or endorse external websites and is not responsible for their content or privacy practices.`,
      ],
    },
    {
      heading: '7. Governing Law',
      paragraphs: [
        'These Terms & Conditions shall be governed by and interpreted in accordance with the laws of India.',
        'Any disputes arising from website use shall be subject to the jurisdiction of courts located in Ahmedabad, Gujarat, India.',
      ],
    },
    {
      heading: '8. Contact Information',
      paragraphs: ['For questions regarding these Terms & Conditions, contact:'],
      contact: {
        name: HOSPITAL_INFO.name,
        lines: [
          HOSPITAL_INFO.address.full,
          `Mobile: ${HOSPITAL_INFO.contact.mobileDisplay}`,
          `Landline: ${HOSPITAL_INFO.contact.landlineDisplay}`,
          `Email: ${HOSPITAL_INFO.contact.email}`,
        ],
      },
    },
  ],
}

export const privacyPolicy = {
  title: 'Privacy Policy',
  lastUpdated: 'December 2026',
  sections: [
    {
      heading: '1. Introduction',
      paragraphs: [
        `${HOSPITAL_INFO.name} respects your privacy and is committed to handling any personal information shared with care.`,
        'This Privacy Policy explains how information may be handled when you browse this website or contact the hospital via telephone or email.',
      ],
    },
    {
      heading: '2. Information You Provide',
      paragraphs: [
        'When you contact the hospital directly by telephone, email, or via the enquiry preview form, information such as your name, phone number, and message may be used solely to respond to your enquiry.',
        'The contact enquiry form on this static website operates in preview mode and does not transmit or store form submissions on a remote server.',
      ],
    },
    {
      heading: '3. Medical Information',
      paragraphs: [
        'Please avoid sharing sensitive personal health records or confidential medical reports through general online forms or unencrypted email unless specifically instructed by authorized hospital personnel.',
      ],
    },
    {
      heading: '4. Third-Party Services',
      paragraphs: [
        'This website provides external links to Google Maps for directions. Interacting with external mapping or communication services is governed by their respective privacy policies.',
      ],
    },
    {
      heading: '5. Updates to This Policy',
      paragraphs: [
        'We may update this Privacy Policy periodically as website functionality evolves. Any updates will be reflected on this page.',
      ],
    },
    {
      heading: '6. Contact Us',
      paragraphs: ['For privacy-related questions, please contact:'],
      contact: {
        name: HOSPITAL_INFO.name,
        lines: [
          HOSPITAL_INFO.address.full,
          `Mobile: ${HOSPITAL_INFO.contact.mobileDisplay}`,
          `Landline: ${HOSPITAL_INFO.contact.landlineDisplay}`,
          `Email: ${HOSPITAL_INFO.contact.email}`,
        ],
      },
    },
  ],
  disclaimer:
    'Information on this website is for general informational purposes only and should not replace professional medical consultation.',
}
