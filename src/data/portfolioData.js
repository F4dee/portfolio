export const profile = {
  fullName: 'John Nathaniel B. Munalem',
  shortName: 'John Nathaniel',
  role: 'UI/UX Designer · Aspiring QA Tester · BSIT Student',
  headline: "Hi, I'm John Nathaniel.",
  intro:
    'UI/UX designer and fourth-year BSIT student based in Cebu City. I have a background in graphic design, design interfaces in Figma, and am currently focused on software QA and writing tests for web and mobile apps.',
  location: 'Cebu City, Philippines',
  university: 'Cebu Institute of Technology - University',
  expectedGrad: 'Expected 2026',
  email: 'pepengjnas@gmail.com',
  githubUrl: 'https://github.com/F4dee',
  githubHandle: 'github.com/F4dee',
  // Replace with your exact LinkedIn profile URL when ready
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=John%20Nathaniel%20Munalem',
  linkedinLabel: 'John Nathaniel Munalem',
  portraitPath: '/portrait.jpg',
  // Free key from https://web3forms.com (or set VITE_WEB3FORMS_ACCESS_KEY in Vercel)
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
};

export const projects = [
  {
    id: 'hudyat',
    title: 'Hudyat',
    subtitle: 'Campus Emergency Drill & Evacuation System',
    category: 'Web & Mobile',
    tag: 'Capstone · In Progress',
    year: '2026',
    role: 'Campus Map, Routing & Reports · 4-member team',
    summary:
      'Emergency drill and evacuation app for CIT-U across a React + Vite web dashboard and Capacitor Android app on Firebase. My role covers Campus Map, Routing & Reports.',
    highlights: [
      '4-member team; React + Vite web app and Capacitor Android app on Firebase for CIT-U',
      'Built campus setup, Dijkstra evacuation routing, QR check-in sheets, and drill reports',
      'Wrote unit tests for routing, report, and campus services with CI on GitHub Actions',
    ],
    tech: ['React', 'Vite', 'Capacitor Android', 'Firebase', 'Unit Tests', 'GitHub Actions'],
    githubUrl: 'https://github.com/tirins00/Hudyat',
  },
  {
    id: 'borrowing',
    title: 'Equipment Borrowing System',
    subtitle: 'Web, API & Android App',
    category: 'Web & Mobile',
    tag: 'Web & Mobile',
    year: '2026',
    role: 'Full-stack & Android',
    summary:
      'Equipment lending system spanning a React web client, Spring Boot + MySQL REST API, and an Android app using Vertical Slice Architecture.',
    highlights: [
      'Built a React web app, Spring Boot + MySQL REST API, and Android app',
      'Added login, rate limiting, borrowing cart, maintenance tickets, and an admin panel',
      'Applied Vertical Slice Architecture across all three apps and used Retrofit for API calls',
    ],
    tech: ['React', 'Spring Boot', 'MySQL', 'Android', 'Retrofit', 'REST API'],
    githubUrl: 'https://github.com/F4dee/EquipmentBorrowingSystem',
  },
  {
    id: 'lfdesk',
    title: 'LF Desk Portal',
    subtitle: 'Student Services Front Desk',
    category: 'Web',
    tag: 'Web App',
    year: '2025–2026',
    role: 'Frontend & Backend',
    summary:
      'Campus front desk portal handling enrollment scheduling, document requests, career guidance, and mental health support.',
    highlights: [
      'Built a Spring Boot + MySQL REST API and a React frontend for campus front desk services',
      'Covers enrollment scheduling, document requests, career guidance, and mental health support',
      'Moved the original Thymeleaf pages to a React app with API-based login and sign-up',
    ],
    tech: ['React', 'Spring Boot', 'MySQL', 'REST API', 'Thymeleaf Migration'],
    githubUrl: 'https://github.com/F4dee/LF-Frontdesk',
  },
  {
    id: 'pawthway',
    title: 'PAWthway',
    subtitle: 'Pet Clinic Appointment System',
    category: 'Web',
    tag: 'Team Project',
    year: '2025',
    role: 'Team project',
    summary:
      'PHP + MySQL web app for booking and managing veterinary clinic appointments, with separate portals for pet owners and clinics.',
    highlights: [
      'Team-built PHP + MySQL web app for booking and managing pet clinic appointments',
      'Separate pet owner and clinic portals, appointment editing, reviews, and notifications',
      'Automated email reminders for appointments scheduled within the next 24 hours',
    ],
    tech: ['PHP', 'MySQL', 'HTML5', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/JhecyLeigh/PAWthway',
  },
];

export const skillGroups = [
  { label: 'Design & Tools', items: ['Figma', 'Canva', 'Git', 'GitHub', 'VS Code', 'Kali Linux'] },
  { label: 'Front-End', items: ['React', 'React Native', 'HTML5', 'CSS', 'JavaScript'] },
  { label: 'Back-End & Lang', items: ['Spring Boot', 'REST APIs', 'Java', 'PHP'] },
  { label: 'Database & Cloud', items: ['MySQL', 'Firebase', 'AWS'] },
];

export const education = [
  {
    school: 'Cebu Institute of Technology - University',
    degree: 'BS Information Technology',
    period: 'Expected 2026',
  },
  {
    school: 'Blessed Trinity College',
    degree: 'Senior High School & High School',
    period: 'Completed',
  },
];

export const certifications = [
  {
    issuer: 'AWS Academy Graduate',
    items: 'Cloud Foundations, Cloud Architecting, Generative AI Foundations',
  },
  {
    issuer: 'IBM SkillsBuild',
    items: 'Hardware Components & Troubleshooting, Network Protocol & Configuration',
  },
  {
    issuer: 'Sololearn',
    items: 'Introduction to HTML, Introduction to JavaScript',
  },
];

export const softSkills = [
  'Attention to Detail',
  'Team Player',
  'Effective Communicator',
  'Problem Solving',
  'Adaptability',
];
