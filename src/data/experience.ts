import type { Job } from './types';

export const experience: Job[] = [
  {
    company: 'Pos Malaysia Berhad',
    location: 'Kuala Lumpur',
    title: 'Angular Front-End Developer',
    start: 'Mar 2024',
    end: 'Present',
    highlights: [
      'Core contributor to Pos Retail Plus, the Angular and Electron point-of-sale system used at Pos Malaysia counters nationwide, delivering 290+ commits across stock management, courier, JPJ, payment and reporting modules.',
      'Redesigned the JPJ road-tax cart logic to process multiple transactions in one cart, and resolved partial-cancellation, subtotal and zero-amount payment edge cases in a regulated government-service flow.',
      'Built serialized stock reports, container stock, stock-take, stock-balancing and stock-return features with REST API integration; one of the two largest contributors to the stock-management module since joining.',
      'Expanded into Flutter on the Pos Malaysia consumer app: delivered Zakat bill payment with dynamic sub-biller fields, regex validation and localisation, backed by a 600-line unit test suite for providers, view models and models.',
      'Delivered runner-verification mismatch reporting and handover workflows in the Flutter parcel-operations app, and refactored the scan-to-print flow with automated tests.',
      'Added Jest test suites to the Nx and NgRx shipment admin portal covering authentication effects, reducers, selectors and facades, parcel approval and shared services, with enforced coverage thresholds.',
      'Shipped releases through GitLab CI, Docker and GitOps pipelines to Kubernetes across development, SIT, UAT, training and production environments.',
      'Mentor and guide a developer on the current project through task planning, technical discussions, code reviews and delivery coordination.',
    ],
  },
  {
    company: 'Silverlake Innovation Sdn Bhd',
    location: 'Kuala Lumpur',
    title: 'UI/UX & Angular Developer (Contract)',
    start: 'Mar 2023',
    end: 'Mar 2024',
    highlights: [
      // TODO: confirm these banking clients belong to this role. Your previous résumé listed them under Pos Malaysia.
      'Built and maintained responsive enterprise banking web applications in AngularJS for Hong Leong Bank and BCA Indonesia, working with cross-functional teams.',
      'Implemented data binding, directives and services, and integrated RESTful APIs with backend teams for reliable data flow.',
      'Profiled and debugged front-end code to improve performance and user experience.',
    ],
  },
  {
    company: 'Allianz Malaysia Berhad',
    location: 'Kuala Lumpur',
    title: 'UI/UX Developer (Contract)',
    start: 'Mar 2022',
    end: 'Mar 2023',
    highlights: [
      'Built a Courier Module from scratch to support document tracking and operational workflows.',
      'Designed UI prototypes and a reusable Figma design system, then implemented them as responsive Angular components.',
      'Integrated REST APIs and data synchronisation with backend teams.',
    ],
  },
  {
    company: 'OMT International Sdn Bhd / Hannah Blossom Sdn Bhd',
    location: 'Selangor',
    title: 'Programmer cum Designer',
    start: 'Sep 2019',
    end: 'Mar 2022',
    highlights: [
      'Designed and built web and mobile applications with Ionic and Angular, including e-commerce front ends and internal inspection systems.',
      'Served as QA lead on government projects, ensuring compliance and release quality.',
    ],
  },
  {
    company: 'Gelombang Digital Sdn Bhd',
    location: 'Selangor',
    title: 'UI/UX Designer',
    start: 'Jan 2019',
    end: 'Sep 2019', // TODO: confirm end date. Your previous résumé only listed January 2019.
    highlights: [
      'Designed user experiences and mobile UI flows for prototype applications.',
      'Led creative direction for a startup project that won first place at UniMaker State Level.',
    ],
  },
];
