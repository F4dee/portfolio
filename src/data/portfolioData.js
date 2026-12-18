export const profile = {
  fullName: 'John Nathaniel B. Munalem',
  shortName: 'John Nathaniel',
  monogram: 'JNM',
  role: 'UI/UX Designer | Aspiring QA Tester | BSIT Student',
  tagline: 'Designing clear interfaces & ensuring software quality.',
  summary:
    'UI/UX designer and BSIT fourth-year student with graphic design experience, interested in software QA, with experience in designing and writing tests and in Figma.',
  location: 'Cebu City, Philippines',
  university: 'Cebu Institute of Technology - University',
  expectedGrad: 'Expected 2026',
  availability: 'Open to UI/UX Design & Software QA Opportunities',
  email: 'pepengjnas@gmail.com',
  githubUrl: 'https://github.com/F4dee',
  githubHandle: '@F4dee',
  // Update with your exact LinkedIn profile URL slug when ready
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=John%20Nathaniel%20Munalem',
  linkedinLabel: 'John Nathaniel Munalem',
  portraitPath: '/portrait.jpg',
  // Get a free key at https://web3forms.com (enter pepengjnas@gmail.com)
  // You can paste it here OR set VITE_WEB3FORMS_ACCESS_KEY in Vercel Environment Variables
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
};

export const pillars = [
  {
    index: '01',
    title: 'UI/UX & Graphic Design',
    description:
      'Translating complex campus and service workflows into clear, user-friendly interfaces in Figma and Canva with strong visual hierarchy and attention to detail.',
  },
  {
    index: '02',
    title: 'Software QA & Testing',
    description:
      'Designing and writing unit tests for critical application flows—such as evacuation routing, reporting, and campus services—verified continuously on GitHub Actions CI.',
  },
  {
    index: '03',
    title: 'Web & Mobile Development',
    description:
      'Hands-on full-stack experience with React, Spring Boot, PHP, MySQL, Firebase, and Android that helps bridge design intent, implementation, and edge-case testing.',
  },
];

export const projects = [
  {
    id: 'hudyat',
    number: '01',
    title: 'Hudyat',
    subtitle: 'Campus Emergency Drill & Evacuation System',
    category: 'Web & Mobile',
    badge: 'Capstone Project',
    year: '2026',
    role: 'UI/UX, Testing & Full-Stack Contributor (4-Member Team)',
    organization: 'Cebu Institute of Technology - University',
    summary:
      'A cross-platform campus safety suite built with a React + Vite web app and Capacitor Android app on Firebase for CIT-U, backed by unit tests and GitHub Actions CI.',
    highlights: [
      '4-member team delivering a React + Vite web app and Capacitor Android app on Firebase for CIT-U.',
      'Built campus map setup, Dijkstra shortest-path evacuation routing, QR check-in sheets, and post-drill reports.',
      'Wrote unit tests covering routing, report generation, and campus services with continuous integration on GitHub Actions.',
    ],
    architectureNote:
      'Combines graph-based Dijkstra evacuation pathfinding with real-time Firebase synchronization and automated CI verification.',
    tech: ['React', 'Vite', 'Capacitor Android', 'Firebase', 'Dijkstra Routing', 'GitHub Actions', 'Unit Testing'],
    githubUrl: 'https://github.com/F4dee',
  },
  {
    id: 'borrowing',
    number: '02',
    title: 'Equipment Borrowing System',
    subtitle: 'Multi-Client Inventory & Lending Platform',
    category: 'Web & Mobile',
    badge: 'Web & Mobile',
    year: '2026',
    role: 'Full-Stack & Mobile Developer',
    organization: 'Academic / Systems Project',
    summary:
      'An end-to-end equipment management ecosystem uniting a React web app, Spring Boot + MySQL REST API, and native Android client.',
    highlights: [
      'Built a React web app, Spring Boot + MySQL REST API, and Android companion application.',
      'Implemented authentication, API rate limiting, borrowing cart flow, maintenance tickets, and an administrative panel.',
      'Applied Vertical Slice Architecture consistently across all three apps and integrated Retrofit for Android API communication.',
    ],
    architectureNote:
      'Vertical Slice Architecture keeps each feature self-contained from API endpoint to UI, reducing cross-layer coupling across Web, Backend, and Android.',
    tech: ['React', 'Spring Boot', 'MySQL', 'REST API', 'Android', 'Retrofit', 'Vertical Slice Architecture'],
    githubUrl: 'https://github.com/F4dee',
  },
  {
    id: 'lfdesk',
    number: '03',
    title: 'LF Desk Portal',
    subtitle: 'Student Services Front Desk',
    category: 'Full-Stack',
    badge: 'Full-Stack Migration',
    year: '2025–2026',
    role: 'UI/UX & Full-Stack Developer',
    organization: 'Campus Front Desk Platform',
    summary:
      'A unified student services web portal streamlining enrollment scheduling, document requests, career guidance, and mental health support.',
    highlights: [
      'Built a Spring Boot + MySQL REST API paired with a modern React frontend for campus front desk operations.',
      'Covers enrollment scheduling, document requests, career guidance, and mental health support in one cohesive portal.',
      'Migrated legacy server-rendered Thymeleaf templates into a decoupled React SPA with API-based login and sign-up.',
    ],
    architectureNote:
      'Decoupled frontend and backend architecture replacing Thymeleaf views with reusable React components and stateless REST authentication.',
    tech: ['React', 'Spring Boot', 'MySQL', 'REST API', 'Thymeleaf Migration', 'API Auth'],
    githubUrl: 'https://github.com/F4dee',
  },
  {
    id: 'pawthway',
    number: '04',
    title: 'PAWthway',
    subtitle: 'Pet Clinic Appointment System',
    category: 'Full-Stack',
    badge: 'Team Project',
    year: '2025',
    role: 'UI/UX & Web Developer',
    organization: 'Team Web Application',
    summary:
      'A dual-portal PHP + MySQL booking platform connecting pet owners and veterinary clinics with real-time scheduling and reminders.',
    highlights: [
      'Team-built PHP + MySQL web application for booking and managing veterinary clinic appointments.',
      'Designed separate pet owner and clinic portals supporting appointment editing, customer reviews, and status notifications.',
      'Implemented automated email reminders for appointments scheduled within the next 24 hours.',
    ],
    architectureNote:
      'Role-separated portal workflows backed by relational MySQL scheduling records and automated 24-hour reminder dispatch.',
    tech: ['PHP', 'MySQL', 'HTML5', 'CSS', 'JavaScript', 'Automated Email'],
    githubUrl: 'https://github.com/F4dee',
  },
];

export const skillGroups = [
  {
    index: '01',
    category: 'Front-End',
    items: ['React', 'React Native', 'HTML5', 'CSS', 'JavaScript'],
  },
  {
    index: '02',
    category: 'Back-End',
    items: ['Spring Boot', 'REST APIs'],
  },
  {
    index: '03',
    category: 'Programming',
    items: ['Java', 'PHP', 'JavaScript'],
  },
  {
    index: '04',
    category: 'Database',
    items: ['MySQL', 'Firebase'],
  },
  {
    index: '05',
    category: 'Cloud',
    items: ['AWS', 'Firebase'],
  },
  {
    index: '06',
    category: 'Design & Tools',
    items: ['Figma', 'Canva', 'Git', 'GitHub', 'VS Code', 'Kali Linux'],
  },
];

export const education = [
  {
    degree: 'BS Information Technology',
    institution: 'Cebu Institute of Technology - University',
    period: 'Expected 2026',
    level: 'Tertiary',
    note: 'Fourth-year BSIT student focused on UI/UX design, software quality assurance and testing, and web & mobile application development.',
  },
  {
    degree: 'Senior High School & High School',
    institution: 'Blessed Trinity College',
    period: 'Completed',
    level: 'Secondary',
    note: 'Completed both Junior High School and Senior High School.',
  },
];

export const certifications = [
  {
    issuer: 'AWS Academy Graduate',
    credentials: ['Cloud Foundations', 'Cloud Architecting', 'Generative AI Foundations'],
    category: 'Cloud & AI',
  },
  {
    issuer: 'IBM SkillsBuild',
    credentials: ['Hardware Components & Troubleshooting', 'Network Protocol & Configuration'],
    category: 'Systems & Networking',
  },
  {
    issuer: 'Sololearn',
    credentials: ['Introduction to HTML', 'Introduction to JavaScript'],
    category: 'Web Foundations',
  },
];

export const softSkills = [
  'Attention to Detail',
  'Team Player',
  'Effective Communicator',
  'Problem Solving',
  'Adaptability',
];
