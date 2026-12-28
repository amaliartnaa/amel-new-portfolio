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
  /** Words between ** and ** are highlighted. */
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
      "Developed the **Quality Intelligent Dashboard (QID)** in Power BI, consolidating **7+ separate dashboards into 1** landing page on the division's SharePoint portal with **25 live KPI cards**, cutting management KPI check time **from ~30 to ~5 minutes** (estimated)",
      'Automated data integration from Excel and SharePoint using Power Query, semantic models, and DAX measures, replacing manual Excel/PowerPoint reporting with dashboards that **auto-refresh every 4 hours**',
      'Cleaned, validated, and migrated **1,400+ quality records** from Excel to SharePoint, and integrated **650+ training records** to monitor employee training completion',
      'Built **Power Apps CVE checksheet** features for 2 evaluation types, Door Closing Speed and Pedal Spec, including vehicle data transfer and evaluation-based screen navigation',
      'Led hands-on Power Apps training for **16 participants from 6 suppliers** on digital Henkaten (change point) management, with 1 supplier now in **pilot implementation** and 5 in trial',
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
      'Developed a **full-stack career website** using Next.js, TypeScript, and Laravel, enabling candidates to register with email verification, complete a 5-step profile, search and apply for open positions, and track their application status',
      "Built the **HR recruitment dashboard** covering **7 recruitment stages**, with applicant filtering, pre-screening questions, test scheduling, email invitations, and automatic sync of accepted candidates to the company's HRMS",
      'Delivered the project over 3 months through regular demos with HR and IT stakeholders, achieving a final supervisor evaluation score of **91/100**',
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
      'Contributed to **AURA, an AI-powered fashion recommender** in partnership with **Matahari Tunjungan Plaza**, by building and shipping key frontend components within a team',
      'Coordinated with ML engineers to define API contracts and handle model responses on the client side for a smooth recommendation experience',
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
      'Contributed to core features for **Anjemin** and **Conation** as part of a team, focusing on responsive layout and intuitive UX, and worked with the backend team to implement structured APIs',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
];
