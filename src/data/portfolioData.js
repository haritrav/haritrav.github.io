/**
 * Central Portfolio Data Configuration
 * -------------------------------------------------------------
 * Update any placeholder values (email, resumeUrl, project repo/demo URLs,
 * or editable project descriptions) right here without touching UI components.
 */

export const PROFILE = {
  name: 'Haritra Venkat',
  displayName: 'HARITRA VENKAT',
  degree: 'Bachelor of Engineering (B.E.) in Electronics and Communication Engineering',
  shortDegree: 'B.E. Electronics & Communication Engineering',
  college: 'Sathyabama Institute of Science and Technology',
  academicYear: '2nd Year',
  graduationYear: '2029',
  cgpa: '8.95',
  location: 'Chennai, India',
  heroGreeting: "Hi, I'm Haritra Venkat",
  heroTagline: 'ECE Student | Aspiring Software Developer | Tech Enthusiast',
  heroIntro:
    "I'm an Electronics and Communication Engineering student passionate about technology, software development, and building creative solutions. I enjoy learning new technologies, exploring different domains, and turning ideas into meaningful projects.",
  // Editable resume link: leave empty ("") to open the built-in Resume Preview & Print/Download modal,
  // or provide a path like "/Haritra_Venkat_Resume.pdf" placed in portfolio/public/.
  resumeUrl: '',
};

export const SOCIAL_PROFILES = [
  {
    id: 'github',
    platform: 'GitHub',
    handle: '@haritrav',
    url: 'https://github.com/haritrav',
    ctaLabel: 'Explore My GitHub',
    description:
      'Browse my repositories, code experiments, and collaborative development work.',
    accent: 'cyan',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: 'Haritra Venkat',
    url: 'https://linkedin.com/in/haritra-venkat-b51817394',
    ctaLabel: 'Connect on LinkedIn',
    description:
      'Connect with me for software engineering opportunities, internships, and tech discussions.',
    accent: 'indigo',
  },
  {
    id: 'credly',
    platform: 'Credly',
    handle: 'haritra-venkat',
    url: 'https://www.credly.com/user/haritra-venkat',
    ctaLabel: 'View My Credentials',
    description:
      'Verify my earned digital badges, technical certifications, and skill credentials.',
    accent: 'emerald',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    handle: 'u/haritrav',
    url: 'https://leetcode.com/u/haritrav/',
    ctaLabel: 'View LeetCode Profile',
    description:
      'Track my data structures, algorithms, and SQL problem-solving practice on LeetCode.',
    accent: 'amber',
  },
];

export const CONTACT_INFO = {
  // Editable placeholder email — replace with your actual contact email
  email: 'haritra.venkat@example.com',
  emailIsPlaceholder: true,
  location: 'Chennai, India',
  linkedinUrl: 'https://linkedin.com/in/haritra-venkat-b51817394',
  githubUrl: 'https://github.com/haritrav',
  leetcodeUrl: 'https://leetcode.com/u/haritrav/',
};

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'problem-solving',
    title: 'Problem-Solving Mindset',
    description:
      'Approaching engineering and software challenges analytically by breaking complex requirements into clear, testable steps.',
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Learning',
    description:
      'Actively expanding beyond core ECE coursework into software development, databases, algorithms, and emerging tech.',
  },
  {
    id: 'team-collaboration',
    title: 'Team Collaboration',
    description:
      'Thriving in cross-functional student teams, hackathons, and campus events where shared ownership drives results.',
  },
  {
    id: 'leadership',
    title: 'Leadership',
    description:
      'Taking initiative to coordinate teammates, align timelines, and keep momentum steady under high-pressure deadlines.',
  },
  {
    id: 'creativity',
    title: 'Creativity & Adaptability',
    description:
      'Adapting quickly to new domains and combining clean UI/UX thinking with practical technical implementation.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages & problem solving',
    accent: 'cyan',
    skills: [
      { name: 'C' },
      { name: 'Python' },
      { name: 'Java', level: 'Basic' },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Structure, styling & responsive layouts',
    accent: 'indigo',
    skills: [{ name: 'HTML' }, { name: 'CSS' }],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational querying & data modeling',
    accent: 'emerald',
    skills: [{ name: 'SQL', level: 'Intermediate' }],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control & collaboration',
    accent: 'amber',
    skills: [{ name: 'GitHub' }],
  },
  {
    id: 'interests',
    title: 'Other Interests',
    subtitle: 'Domains I am actively exploring',
    accent: 'violet',
    skills: [
      { name: 'UI/UX Design' },
      { name: 'Data Structures and Algorithms' },
      { name: 'Artificial Intelligence' },
      { name: 'Embedded Systems' },
    ],
  },
];

/**
 * Add new projects by appending an object to this array.
 * Leave `liveUrl` empty ("") to open an interactive preview sheet instead of an external link.
 */
export const PROJECTS = [
  {
    id: 'sist-events',
    title: 'SIST EVENTS',
    category: 'Web Application',
    status: 'Featured Project',
    description:
      'A college event management website designed to help students access information about college events, including venue, date and time, through a centralized platform.',
    tags: ['HTML', 'CSS', 'Web Platform', 'Centralized UI'],
    highlights: [
      'Centralized discovery of campus events in one accessible portal',
      'Clear display of event venue, date, and schedule details',
      'Designed with students and usability at the center',
    ],
    githubUrl: 'https://github.com/haritrav',
    githubIsProfileFallback: true,
    liveUrl: '',
    isEditableDescription: false,
  },
  {
    id: 'madhare',
    title: 'MADHARE',
    category: 'Event Build · MRG College',
    status: 'Editable Description',
    description:
      'A website developed during an event at MRG College, Maduravoyal. [Editable placeholder: click the edit icon on this card or update src/data/portfolioData.js to add features, architecture, and outcomes.]',
    tags: ['HTML', 'CSS', 'Event Project'],
    highlights: [
      'Built during a live college event at MRG College, Maduravoyal',
      'Rapid prototyping and implementation within event constraints',
      'Ready to expand with additional feature and tech-stack details',
    ],
    githubUrl: 'https://github.com/haritrav',
    githubIsProfileFallback: true,
    liveUrl: '',
    isEditableDescription: true,
  },
];

export const HACKATHON_EXPERIENCE = [
  {
    id: 'nexora',
    title: 'NEXORA – National Level 24-Hour Hackathon',
    role: 'Team Leader',
    format: '24-Hour National Hackathon',
    points: [
      'Participated in a national-level hackathon.',
      'Served as Team Leader.',
      'Collaborated with teammates to develop solutions under time constraints.',
    ],
  },
];

/**
 * Add new certifications by appending an entry below.
 */
export const CERTIFICATIONS = [
  {
    id: 'hackerrank-sql-intermediate',
    title: 'HackerRank SQL Intermediate Certification',
    issuer: 'HackerRank',
    level: 'Intermediate',
    credentialUrl: 'https://www.credly.com/user/haritra-venkat',
    summary:
      'Verified intermediate proficiency in SQL querying, joins, aggregations, and relational problem solving.',
  },
];

export const INDUSTRIAL_VISITS = [
  {
    id: 'tansam',
    organization: 'TANSAM',
    fullName: 'Tamil Nadu Smart and Advanced Manufacturing Centre',
    category: 'Advanced Manufacturing & Industry 4.0',
    description:
      'Professional industrial learning visit exploring smart manufacturing environments, engineering workflows, and how digital technologies bridge modern industry operations.',
    // Optional editable note placeholder
    editablePrompt: 'Add personal takeaways or observed systems in portfolioData.js',
  },
  {
    id: 'kalpakkam-bhavini',
    organization: 'Kalpakkam Atomic Power Station / BHAVINI',
    fullName: 'Nuclear Power Generation & Engineering Facility',
    category: 'Power Systems, Instrumentation & Safety Engineering',
    description:
      'Industrial exposure visit to large-scale power engineering infrastructure, observing high-reliability systems, control instrumentation, and strict engineering protocols.',
    editablePrompt: 'Add personal takeaways or observed systems in portfolioData.js',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'badminton',
    title: 'Badminton Medals & Achievements',
    category: 'Sports & Athletics',
    description:
      'Recognized with medals and competitive achievements in badminton, reflecting discipline, agility, focus, and consistent practice.',
  },
  {
    id: 'cultural',
    title: 'Cultural Event Participation & Prizes',
    category: 'Arts & Campus Culture',
    description:
      'Active participant and prize winner across cultural events, bringing creative energy and stage confidence alongside academics.',
  },
  {
    id: 'leadership-collab',
    title: 'Team Leadership & Collaborative Activities',
    category: 'Leadership & Teamwork',
    description:
      'Led teams and collaborated across technical and campus initiatives, coordinating responsibilities and supporting peers toward shared goals.',
  },
];
