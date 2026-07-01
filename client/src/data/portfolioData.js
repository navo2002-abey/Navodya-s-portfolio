export const profile = {
  name: 'Navodya Abeywickrama',
  title: 'Information Technology Undergraduate',
  roles: [
    'Full-Stack Developer',
    'Mobile App Developer',
    'UI/UX Engineer',
    'Quality Assurance Enthusiast',
  ],
  tagline:
    'Crafting modern web & mobile experiences with clean code, thoughtful design, and a passion for building real-world solutions.',
  email: 'navodya.abewickrama@gmail.com',
  phoneCall: '+94 70 504 4426',
  phoneWhatsApp: '+94 76 444 9102',
  linkedin: 'https://linkedin.com/in/navodya-abeywickrama-280aa6319',
  github: 'https://github.com/navo2002-abey',
  cvUrl: '/Navodya_Abeywickrama_CV.pdf',
  location: 'Malabe, Colombo, Sri Lanka',
  nationality: 'Sri Lankan',
  languages: ['English', 'Sinhala'],
  interests: ['Acquiring New Skills', 'Volunteering', 'Community Involvement'],
};

export const objective =
  'Motivated and detail-oriented Information Technology undergraduate seeking an IT internship to apply expertise in full-stack web development, mobile application development, UI/UX engineering, and quality assurance. Eager to contribute to real-world projects using modern technologies while gaining hands-on industry experience, improving problem-solving abilities, and developing professional competencies in a collaborative environment.';

export const skills = [
  { category: 'Programming Languages', items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'PHP', 'HTML5', 'CSS3'], icon: '💻' },
  { category: 'Frameworks & Libraries', items: ['React.js', 'Node.js', 'Express.js', 'Spring Boot', 'Tailwind CSS'], icon: '⚡' },
  { category: 'Databases', items: ['MySQL', 'MongoDB'], icon: '🗄️' },
  { category: 'Mobile Development', items: ['Android', 'Kotlin', 'Android Studio'], icon: '📱' },
  { category: 'UI/UX & Design', items: ['Figma', 'Mockflow', 'Draw.io', 'Wireframing', 'Prototyping'], icon: '🎨' },
  { category: 'DevOps & Tools', items: ['Git', 'GitHub', 'GitHub Actions', 'CI/CD', 'VS Code', 'Cursor'], icon: '🚀' },
];

export const techStack = [
  {
    group: 'Frontend',
    description: 'Building responsive, modern user interfaces',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript'],
  },
  {
    group: 'Backend',
    description: 'APIs, server logic, and application architecture',
    items: ['Node.js', 'Express.js', 'Spring Boot', 'Java', 'PHP', 'Python'],
  },
  {
    group: 'Database',
    description: 'Data storage, modeling, and management',
    items: ['MongoDB', 'MySQL'],
  },
  {
    group: 'Mobile',
    description: 'Android apps and mobile UI design',
    items: ['Kotlin', 'Android Studio', 'Android'],
  },
  {
    group: 'Design & QA',
    description: 'Prototyping, UX, and quality workflows',
    items: ['Figma', 'Mockflow', 'UI/UX', 'Wireframing', 'REST API'],
  },
  {
    group: 'DevOps',
    description: 'Version control, automation, and deployment',
    items: ['Git', 'GitHub', 'GitHub Actions', 'CI/CD'],
  },
];

export const projects = [
  {
    id: 'smart-gym',
    name: 'Smart-Gym',
    subtitle: 'Gym Management System',
    year: '3rd Year, 1st Semester',
    category: 'Full-Stack',
    icon: '🏋️',
    color: 'from-amber-500 to-orange-600',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'GitHub Actions'],
    description: 'Full-stack gym management system for SLIIT campus — memberships, equipment tracking, and admin dashboards.',
    highlights: [
      'Built RESTful APIs with Node.js/Express.js and responsive React frontend',
      'Member registration, workout tracking, and admin dashboard modules',
      'GitHub Actions CI/CD pipeline for automated testing and deployment',
    ],
    github: 'https://github.com/navo2002-abey/Smart-Gym',
    image: '/images/projects/smart-gym.png',
  },
  {
    id: 'smart-campus',
    name: 'Smart-Campus',
    subtitle: 'Facility & Asset Management',
    year: '3rd Year, 1st Semester',
    category: 'Enterprise',
    icon: '🏢',
    color: 'from-blue-500 to-indigo-600',
    tech: ['Spring Boot', 'React.js', 'REST API', 'MySQL', 'GitHub Actions'],
    description: 'Unified platform for facility bookings, asset management, and maintenance incident handling.',
    highlights: [
      'Role-based access control (RBAC) with auditable workflow',
      'Spring Boot REST API backend with React client UI',
      'Maintenance ticketing with technician updates and resolutions',
    ],
    github: 'https://github.com/navo2002-abey/it3030-paf-2026-smart-campus-group23',
    image: '/images/projects/smart-campus.png',
  },
  {
    id: 'medicura',
    name: 'MediCura',
    subtitle: 'Online Medical Center',
    year: '2nd Year, 2nd Semester',
    category: 'Full-Stack',
    icon: '🏥',
    color: 'from-emerald-500 to-teal-600',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    description: 'Healthcare management system with authentication, appointments, and data management.',
    highlights: [
      'User authentication and appointment handling',
      'RESTful API design with MongoDB data modeling',
      'Complete patient-doctor workflow management',
    ],
    image: '/images/projects/medicura.png',
  },
  {
    id: 'toytale',
    name: 'ToyTale',
    subtitle: 'Soft Toy Store App',
    year: '2nd Year, 2nd Semester',
    category: 'UI/UX',
    icon: '🧸',
    color: 'from-pink-500 to-rose-600',
    tech: ['Figma', 'UI/UX', 'Prototyping'],
    description: 'High-fidelity mobile UI prototypes for a soft toy e-commerce store.',
    highlights: [
      'User journey mapping and visual consistency',
      'Interactive prototypes following usability principles',
      'Complete purchase funnel and checkout flow design',
    ],
    image: '/images/projects/toytale.png',
  },
  {
    id: 'wellness',
    name: 'Wellness',
    subtitle: 'Personal Wellness App',
    year: '2nd Year, 2nd Semester',
    category: 'Mobile',
    icon: '🧘',
    color: 'from-violet-500 to-purple-600',
    tech: ['Kotlin', 'Android Studio'],
    description: 'Native Android wellness tracker with local data persistence.',
    highlights: [
      'Data persistence without external database',
      'Android lifecycle management with Kotlin',
      'Daily hydration, sleep, and activity tracking',
    ],
    image: '/images/projects/wellness.png',
  },
  {
    id: 'ticketilanka',
    name: 'TicketiLanka',
    subtitle: 'Bus Ticket Reservation',
    year: '2nd Year, 1st Semester',
    category: 'Backend',
    icon: '🚌',
    color: 'from-cyan-500 to-blue-600',
    tech: ['Java'],
    description: 'Online bus ticket booking system with seat reservation functionality.',
    highlights: [
      'Backend logic with data validation',
      'Seat reservation and booking flow',
      'System flow optimization',
    ],
    image: '/images/projects/ticketilanka.png',
  },
  {
    id: 'landlanka',
    name: 'LandLanka',
    subtitle: 'Online Land Sale System',
    year: '1st Year, 2nd Semester',
    category: 'Web',
    icon: '🏠',
    color: 'from-lime-500 to-green-600',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    description: 'Responsive web platform for property listings and inquiries.',
    highlights: [
      'CRUD operations with MySQL database',
      'Responsive property listing interface',
      'Inquiry management system',
    ],
    image: '/images/projects/landlanka.png',
  },
  {
    id: 'recipepal',
    name: 'RecipePal',
    subtitle: 'Recipe Mobile App',
    year: '2nd Year, 2nd Semester',
    category: 'UI Design',
    icon: '🍳',
    color: 'from-orange-500 to-red-500',
    tech: ['Android Studio', 'UI Design'],
    description: 'Intuitive UI screens for recipe browsing and navigation.',
    highlights: [
      'Category carousels and recipe detail views',
      'Modern Android layout guidelines',
      'Fluid navigation patterns',
    ],
    image: '/images/projects/recipepal.png',
  },
];

export const education = [
  {
    degree: 'Bachelor of Science (Honours) in Information Technology',
    institution: 'Sri Lanka Institute of Information Technology (SLIIT), Malabe',
    period: 'October 2023 – Present',
    status: '3rd Year Undergraduate',
    icon: '🎓',
  },
  {
    degree: 'Diploma in English',
    institution: 'ESOFT Metro Campus, Matara',
    period: 'February 2022 – October 2022',
    status: 'Successfully Completed',
    icon: '📚',
  },
  {
    degree: 'G.C.E. Advanced Level – Physical Science Stream',
    institution: 'Godapitiya National School, Akuressa, Matara',
    period: '2022',
    status: 'Successfully Completed',
    icon: '🏫',
  },
];

export const certifications = [
  {
    title: 'MongoDB Data Modeling Path',
    issuer: 'MongoDB University',
    year: '2026',
    description: 'Schema design, data relationships, indexing strategies, and best practices.',
  },
  {
    title: 'Full-Stack Web Development Certificate',
    issuer: 'Professional Course (2 Months)',
    year: '2026',
    description: 'Modern full-stack development — frontend frameworks, backend APIs, deployment.',
  },
  {
    title: 'AI/ML Engineer – Stage 1',
    issuer: 'SLIIT — Centre for Open and Distance Education',
    year: '2026',
    certId: 'uku5wxedho',
    description: 'ML fundamentals, data preprocessing, and model evaluation.',
  },
  {
    title: 'AI/ML Engineer – Stage 2',
    issuer: 'SLIIT — Centre for Open and Distance Education',
    year: '2026',
    certId: 'raiy89pigk',
    description: 'Advanced AI/ML engineering concepts building on Stage 1.',
  },
  {
    title: 'Preparation for Job Interviews',
    issuer: 'Professional Development',
    year: '2026',
    description: 'Interview strategies, communication skills, and career readiness.',
  },
  {
    title: 'Search Engine Optimization (SEO)',
    issuer: 'Squarespace Course',
    year: '2026',
    description: 'SEO fundamentals, website optimization, and digital visibility.',
  },
  {
    title: 'Introduction to Project Management',
    issuer: 'ClickUp Course',
    year: '2026',
    description: 'Task management, team collaboration, and productivity workflows.',
  },
];

export const competencies = {
  technical: ['Software Development Fundamentals', 'Problem Solving & Logical Thinking', 'Attention to Detail'],
  professional: ['Team Collaboration', 'Communication', 'Time Management', 'Adaptability & Fast Learning'],
  leadership: ['Initiative-Taking', 'Pressure Handling', 'Leadership in Group-Based Projects'],
};

export const areasOfInterest = [
  'Full-Stack Web Development',
  'Mobile Application Development',
  'UI/UX Design',
  'Software Engineering',
  'Quality Assurance & Testing',
  'AI/ML Engineering',
  'Project Management',
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
