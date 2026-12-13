import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { HOSPITAL_INFO } from '../data/hospital'

export default function SEOMetaTags() {
  const location = useLocation()

  useEffect(() => {
    const seoData = {
      '/': {
        title: `${HOSPITAL_INFO.name} | Vatva, Ahmedabad`,
        description:
          'Roshan General Hospital in Saiyedwadi, Vatva, Ahmedabad, Gujarat. Dedicated to providing accessible medical care and healthcare services for individuals and families.',
        keywords:
          'Roshan General Hospital, hospital in Vatva, hospital in Saiyedwadi Ahmedabad, general physician Vatva, healthcare Vatva Ahmedabad',
        ogTitle: `${HOSPITAL_INFO.name} | Healthcare in Vatva, Ahmedabad`,
        ogDescription:
          'Dedicated to providing accessible medical care and healthcare services for individuals and families in Vatva, Ahmedabad.',
      },
      '/about': {
        title: `About Us | ${HOSPITAL_INFO.name}`,
        description:
          'Learn about Roshan General Hospital in Saiyedwadi, Vatva, Ahmedabad, Gujarat, our approach to patient care, and hospital location.',
        keywords:
          'About Roshan General Hospital, Vatva hospital, Saiyedwadi healthcare Ahmedabad',
        ogTitle: `About Us | ${HOSPITAL_INFO.name}`,
        ogDescription:
          'Roshan General Hospital is a healthcare facility located in Saiyedwadi, Vatva, Ahmedabad.',
      },
      '/departments': {
        title: `Departments & Specialities | ${HOSPITAL_INFO.name}`,
        description:
          'Explore historically listed medical departments and specialities at Roshan General Hospital, Vatva, Ahmedabad, including General Medicine, Orthopaedics, General Surgery, Gynaecology, Paediatrics, and Neurology.',
        keywords:
          'Roshan General Hospital departments, General Medicine Vatva, Paediatrics Vatva, Orthopaedics Vatva, General Surgery Vatva',
        ogTitle: `Departments & Specialities | ${HOSPITAL_INFO.name}`,
        ogDescription:
          'Medical specialities associated with Roshan General Hospital in Vatva, Ahmedabad (subject to current hospital confirmation).',
      },
      '/services': {
        title: `Departments & Specialities | ${HOSPITAL_INFO.name}`,
        description:
          'Explore historically listed medical departments and specialities at Roshan General Hospital, Vatva, Ahmedabad.',
        keywords: 'Roshan General Hospital services, medical departments Vatva Ahmedabad',
        ogTitle: `Departments & Specialities | ${HOSPITAL_INFO.name}`,
        ogDescription:
          'Medical specialities associated with Roshan General Hospital in Vatva, Ahmedabad.',
      },
      '/doctors': {
        title: `Doctors Directory | ${HOSPITAL_INFO.name}`,
        description:
          'Publicly listed doctors associated with Roshan General Hospital in Vatva, Ahmedabad: Dr. Ziyauddin S. Kazi, Dr. Rinkesh Panchal, and Dr. Krunal Shah.',
        keywords:
          'Dr Ziyauddin S Kazi, Dr Rinkesh Panchal, Dr Krunal Shah, Roshan General Hospital doctors, doctors in Vatva Ahmedabad',
        ogTitle: `Doctors Directory | ${HOSPITAL_INFO.name}`,
        ogDescription:
          'Directory of medical professionals associated with Roshan General Hospital, Vatva, Ahmedabad.',
      },
      '/facilities': {
        title: `Facilities & Medical Services | ${HOSPITAL_INFO.name}`,
        description:
          'Information on historically advertised diagnostic facilities and surgical/therapy services at Roshan General Hospital, Vatva, Ahmedabad.',
        keywords:
          'Roshan General Hospital facilities, X-ray Vatva, Sonography Vatva, ECG, Laboratory services, Physiotherapy Vatva',
        ogTitle: `Facilities & Medical Services | ${HOSPITAL_INFO.name}`,
        ogDescription:
          'Historically advertised diagnostic facilities and medical services at Roshan General Hospital (subject to current confirmation).',
      },
      '/location': {
        title: `Find Us & Location | ${HOSPITAL_INFO.name}`,
        description:
          'Find Roshan General Hospital at D-13 to D-18, Silicon Avenue, Opposite Gokul Tenament, Saiyedwadi, Vatva, Ahmedabad, Gujarat 380050. Directions and hospital contact numbers.',
        keywords:
          'Roshan General Hospital location, Silicon Avenue Saiyedwadi Vatva, Gokul Tenament Vatva, Ahmedabad 380050 hospital',
        ogTitle: `Find Us | ${HOSPITAL_INFO.name}`,
        ogDescription:
          'Directions, address, nearby landmark, and contact information for Roshan General Hospital in Vatva, Ahmedabad.',
      },
      '/contact': {
        title: `Contact Us | ${HOSPITAL_INFO.name}`,
        description:
          'Contact Roshan General Hospital at D-13 to D-18, Silicon Avenue, Opposite Gokul Tenament, Saiyedwadi, Vatva, Ahmedabad. Mobile: +91 94260 07281, Landline: 079 2571 4528.',
        keywords:
          'Roshan General Hospital contact, Silicon Avenue Vatva address, +91 94260 07281, 079 2571 4528, roshanhospital@yahoo.com',
        ogTitle: `Contact Us | ${HOSPITAL_INFO.name}`,
        ogDescription:
          'Address, telephone numbers, email, and directions for Roshan General Hospital in Vatva, Ahmedabad.',
      },
      '/privacy-policy': {
        title: `Privacy Policy | ${HOSPITAL_INFO.name}`,
        description: 'Privacy Policy for the Roshan General Hospital website.',
        keywords: 'Roshan General Hospital privacy policy',
        ogTitle: `Privacy Policy | ${HOSPITAL_INFO.name}`,
        ogDescription: 'Privacy Policy for the Roshan General Hospital website.',
      },
      '/terms-and-conditions': {
        title: `Terms & Conditions | ${HOSPITAL_INFO.name}`,
        description: 'Terms & Conditions for using the Roshan General Hospital website.',
        keywords: 'Roshan General Hospital terms and conditions',
        ogTitle: `Terms & Conditions | ${HOSPITAL_INFO.name}`,
        ogDescription: 'Terms & Conditions for using the Roshan General Hospital website.',
      },
    }

    const currentSEO = seoData[location.pathname] || seoData['/']
    document.title = currentSEO.title

    const updateMetaTag = (name, content, isProperty = false) => {
      let meta = document.querySelector(
        isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`
      )

      if (!meta) {
        meta = document.createElement('meta')
        if (isProperty) {
          meta.setAttribute('property', name)
        } else {
          meta.setAttribute('name', name)
        }
        document.head.appendChild(meta)
      }

      meta.setAttribute('content', content)
    }

    updateMetaTag('title', currentSEO.title)
    updateMetaTag('description', currentSEO.description)
    updateMetaTag('keywords', currentSEO.keywords)
    updateMetaTag('og:title', currentSEO.ogTitle, true)
    updateMetaTag('og:description', currentSEO.ogDescription, true)
    updateMetaTag('twitter:title', currentSEO.ogTitle)
    updateMetaTag('twitter:description', currentSEO.ogDescription)
  }, [location.pathname])

  return null
}
