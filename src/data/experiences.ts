type Experience = {
  role: string;
  company: string;
  employmentType: string;
  timeline: string;
  location: string;
  workArrangement: string;
  initials: string;
  logo?: string;
  linkedin?: string;
  instagram?: string;
  website?: string;
  descriptions: string[];
  tech: string[];
};

export const experiences: Experience[] = [
  {
    role: 'Quality Audit & Development - DX Quality Enhancement',
    company: 'Toyota Motor Manufacturing Indonesia',
    employmentType: 'Internship',
    timeline: 'Aug 2026 - Present',
    location: 'Karawang Regency, West Java, Indonesia',
    workArrangement: 'On-site',
    initials: 'TM',
    logo: '/images/experiences/tmmin.png',
    linkedin: 'https://www.linkedin.com/company/toyota-indonesia-tmmin/home/',
    descriptions: [
      'Developed the Quality Intelligent Dashboard (QID) in Power BI, consolidating 7+ separate dashboards into a single landing page with 25 live KPI cards for Quality Division management',
      'Built semantic models and DAX measures, and automated data integration from Excel and SharePoint using Power Query, cutting report update time from ~60 to ~5 minutes (estimated)',
      "Worked with section heads and data owners to define KPIs, validate dashboard values against source data, and embed QID in the division's SharePoint portal",
      'Cleaned, validated, and migrated 1,400+ quality records from Excel to SharePoint, and integrated 650+ training records to monitor employee training completion',
      'Built Power Apps CVE checksheet features for 2 evaluation types, Door Closing Speed and Pedal Spec, including vehicle data transfer and evaluation-based screen navigation',
      'Led hands-on Power Apps training for 16 participants from 6 suppliers on digital Henkaten (change point) management, guiding 1 supplier to pilot implementation and 5 to the trial phase',
    ],
    tech: [
      'Microsoft Power BI',
      'Microsoft Power Apps',
      'Microsoft SharePoint',
      'Microsoft Power Automate',
      'DAX',
      'Power Query',
    ],
  },
  {
    role: 'Information Technology Developer',
    company: 'Satoria Group',
    employmentType: 'Internship',
    timeline: 'Aug 2025 - Dec 2025',
    location: 'Surabaya, East Java, Indonesia',
    workArrangement: 'On-site',
    initials: 'SG',
    logo: '/images/experiences/satoria.png',
    linkedin: 'https://www.linkedin.com/company/89793617/',
    descriptions: [
      'Developed a full-stack Satoria Career Website using Next.js, TypeScript, and Laravel, covering the end-to-end recruitment workflow across 7 HRD process stages, from candidate registration and screening to multi-stage evaluation and employee data synchronization with the company’s HRMS.',
      'Designed and implemented responsive and user-friendly interfaces while integrating frontend components with backend APIs to support recruitment data processing and workflow management.',
      'Collaborated with stakeholders throughout a 4-month agile development cycle, participating in regular sprint activities, progress reviews, and stakeholder demonstrations to ensure alignment with business requirements.',
      'Successfully delivered the project with a final supervisor evaluation score of 91/100, covering both academic and non-academic competencies.',
    ],
    tech: ['Next.js', 'TypeScript', 'Laravel'],
  },
  {
    role: 'Software Engineer',
    company: 'Avalon AI Group',
    employmentType: 'Contract',
    timeline: 'Nov 2024 - Oct 2025',
    location: 'Surabaya, East Java, Indonesia',
    workArrangement: 'On-site',
    initials: 'AA',
    logo: '/images/experiences/avalon.jpg',
    linkedin: 'https://www.linkedin.com/company/91173451/',
    instagram: 'https://www.instagram.com/avalonai.org_/',
    website: 'https://avalon-ai.org/',
    descriptions: [
      'Developed and shipped key frontend components for AURA, an AI-powered fashion recommendation platform developed in partnership with Matahari Tunjungan Plaza.',
      'Implemented responsive and interactive user interfaces to support the end-to-end fashion recommendation experience across different user interactions.',
      'Collaborated with Machine Learning engineers to define API contracts, integrate model outputs, and handle recommendation responses on the client side.',
      'Contributed to the integration between the frontend application and AI recommendation services, ensuring that model-generated results could be presented clearly and consistently to users.',
    ],
    tech: [
      'Android Development',
      'Android Studio',
      'Kotlin',
      'Firebase',
      'Next.js',
      'Tailwind CSS',
      'TypeScript',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'BETA U',
    employmentType: 'Freelance',
    timeline: 'Jun 2024 - Sep 2025',
    location: 'Surabaya, East Java, Indonesia',
    workArrangement: 'Remote',
    initials: 'BU',
    logo: '/images/experiences/betau.jpg',
    linkedin: 'https://www.linkedin.com/company/99302296/',
    instagram: 'https://www.instagram.com/betafor.u/',
    descriptions: [
      'Developed core frontend features for Anjemin, a student-focused delivery platform, and Conation, a coffee e-commerce platform connecting local farmers with buyers.',
      'Built responsive interfaces and reusable frontend components with a focus on usability, intuitive navigation, and consistent user experience across different screen sizes.',
      'Collaborated closely with backend developers to define API requirements and implement structured API integrations for reliable data exchange between frontend and backend services.',
      'Contributed to feature development and iteration throughout the development process, helping maintain scalable and maintainable frontend codebases.',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
];
