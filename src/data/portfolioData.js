import heroPortrait from '../assets/hero-portrait.png'

export const PROFILE = {
  greeting: 'Hi, I am',
  name: 'Hoang Le',
  role: 'Front-end Developer / UI Designer',
  email: 'h2537983@gmail.com',
  portrait: heroPortrait,
  portfolioBanner: '/assets/portfolio-banner.png',
  copyright: '© 2026 Hoang Le. All Rights Reserved.',
}

export const NAV_LINKS = [
  { label: 'About me', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Portfolio', href: '#portfolio' },
]

export const SOCIAL_LINKS = [
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:h2537983@gmail.com',
    icon: 'mail',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/HenryTea',
    icon: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/',
    icon: 'linkedin',
  },
]

export const FOOTER_SOCIALS = [
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/le.hoang.118298', icon: 'facebook' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/', icon: 'linkedin' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/h2537983/', icon: 'instagram' },
  { id: 'email', label: 'Email', href: 'mailto:h2537983@gmail.com', icon: 'mail' },
]

export const INTRO_BANNER = {
  watermark: 'HL',
  title: 'WHO I AM',
  description:
    'I’m a final-year Software Engineering student at FPT University Hanoi and a freelance Front-end Developer specializing in React and Figma-to-code workflows. Fluent in English with working proficiency in Japanese and Chinese, I collaborate smoothly across diverse teams to build clean, responsive web applications. Off the clock, I’m a dedicated Formula 1 fan—which probably explains my obsession with precision, telemetry-level detail, and shaving milliseconds off load times.',
  ctaLabel: 'READ MORE',
  ctaHref: '#about',
}

export const ABOUT = {
  heading: 'ABOUT ME',
  description:
    'Passionate about modern web architecture, thoughtful typography, and fluid micro-interactions. I enjoy bridging the gap between design and engineering to deliver interfaces that feel fast, intuitive, and polished on every screen.',
  ctaLabel: 'EXPLORE',
  ctaHref: '#portfolio',
}

export const SERVICES = [
  {
    id: 'design',
    title: 'DESIGN',
    description:
      'I can design the site based on your needs and suggestions. I can also design the site from scratch and consult you during the job.',
    icon: 'design',
  },
  {
    id: 'development',
    title: 'DEVELOPMENT',
    description:
      'Based on a project created by me or another one sent by you, I can program the website to be fully functional and responsive.',
    icon: 'development',
  },
  {
    id: 'maintenance',
    title: 'MAINTENANCE',
    description:
      'In case of any problems or the need for changes, I can introduce new functionalities, performance upgrades, and reliable solutions.',
    icon: 'maintenance',
  },
]

export const SKILL_GROUPS = [
  {
    id: 'using-now',
    title: 'USING NOW:',
    items: [
      { name: 'HTML5', icon: 'html5', color: '#E44D26' },
      { name: 'CSS3', icon: 'css3', color: '#1572B6' },
      { name: 'SASS', icon: 'sass', color: '#CC6699' },
      { name: 'JAVASCRIPT', icon: 'javascript', color: '#F0DB4F' },
      { name: 'REACT', icon: 'react', color: '#61DAFB' },
      { name: 'BOOTSTRAP', icon: 'bootstrap', color: '#7952B3' },
      { name: 'GIT', icon: 'git', color: '#F05032' },
      { name: 'FIGMA', icon: 'figma', color: '#0ACF83' },
    ],
  },
  {
    id: 'learning',
    title: 'LEARNING:',
    items: [
      { name: 'NODEJS', icon: 'nodejs', color: '#339933' },
      { name: 'MySQL', icon: 'mysql', color: '#00758F' },
      { name: 'MONGODB', icon: 'mongodb', color: '#47A248' },
      { name: 'TYPESCRIPT', icon: 'typescript', color: '#3178C6' },
    ],
  },
  {
    id: 'other',
    title: 'OTHER SKILLS:',
    items: [
      { name: 'ENGLISH C1/C2', icon: 'english', color: '#1A1A1A' },
      { name: 'VIETNAMESE NATIVE', icon: 'vietnamese', color: '#DA251D' },
      { name: 'JAPANESE INTERMEDIATE', icon: 'japanese', color: '#BC002D' },
      { name: 'CHINESE INTERMEDIATE', icon: 'chinese', color: '#DE2910' },
      { name: 'BLENDER', icon: 'blender', color: '#E87D0D' },
      { name: 'C++', icon: 'cplusplus', color: '#00599C' },
      { name: 'C', icon: 'c', color: '#283593' },
    ],
  },
]

export const PORTFOLIO_FILTERS = [
  { id: 'all', label: 'ALL' },
  { id: 'coded', label: 'CODED' },
  { id: 'designed', label: 'DESIGNED' },
]

export const PROJECTS = [
  {
    id: 'project-1',
    title: 'Diary',
    subtitle: 'a Diary in React.js (Using Yelp API)',
    categoryLabel: 'coded, designed',
    categories: ['coded', 'designed'],
    image: '/assets/diary.png',
    description:
      'A Diary web app built with React.js, featuring real-time filtering, clean card layouts, and responsive mobile-first design powered by the Yelp API.',
    tech: ['React', 'JavaScript', 'Yelp API'],
    demoUrl: 'https://diary-tau-two.vercel.app/',
    repoUrl: 'https://github.com/HenryTea/Diary',
  },
  // {
  //   id: 'project-2',
  //   title: 'Nova Studio',
  //   subtitle: 'Minimalist creative agency landing page & CMS',
  //   categoryLabel: 'coded, designed',
  //   categories: ['coded', 'designed'],
  //   image: '/assets/project-2.jpg',
  //   description:
  //     'An editorial portfolio and studio showcase with fluid scroll transitions, sharp typographic hierarchy, and modular case study layouts crafted in Figma and React.',
  //   tech: ['React', 'Tailwind CSS', 'Framer Motion'],
  //   demoUrl: 'https://example.com',
  //   repoUrl: 'https://github.com/HenryTea',
  // },
  // {
  //   id: 'project-3',
  //   title: 'Mono Commerce',
  //   subtitle: 'Modern headless storefront interface concept',
  //   categoryLabel: 'designed',
  //   categories: ['designed'],
  //   image: '/assets/project-3.jpg',
  //   description:
  //     'A high-contrast e-commerce UI kit designed in Figma with product quick-views, responsive grid systems, and a streamlined checkout experience.',
  //   tech: ['Figma', 'Design System', 'UI/UX'],
  //   demoUrl: 'https://example.com',
  //   repoUrl: 'https://github.com/HenryTea',
  // },
  // {
  //   id: 'project-4',
  //   title: 'Pulse Dashboard',
  //   subtitle: 'Real-time analytics & workflow control center',
  //   categoryLabel: 'coded',
  //   categories: ['coded'],
  //   image: '/assets/project-4.jpg',
  //   description:
  //     'A performant SaaS dashboard interface featuring interactive data views, keyboard-accessible dialogs, and dark/light adaptive surfaces.',
  //   tech: ['React', 'TypeScript', 'Tailwind CSS'],
  //   demoUrl: 'https://example.com',
  //   repoUrl: 'https://github.com/HenryTea',
  // },
  // {
  //   id: 'project-5',
  //   title: 'Chronicle Blog',
  //   subtitle: 'Fast, typography-first publishing experience',
  //   categoryLabel: 'designed',
  //   categories: ['designed'],
  //   image: '/assets/project-5.jpg',
  //   description:
  //     'A serene editorial blog design exploring balanced white space, readable column widths, and refined monochrome photography treatments.',
  //   tech: ['Figma', 'Typography', 'Prototyping'],
  //   demoUrl: 'https://example.com',
  //   repoUrl: 'https://github.com/HenryTea',
  // },
  // {
  //   id: 'project-6',
  //   title: 'Taskflow App',
  //   subtitle: 'Collaborative kanban board with smooth drag UI',
  //   categoryLabel: 'coded, designed',
  //   categories: ['coded', 'designed'],
  //   image: '/assets/project-6.jpg',
  //   description:
  //     'A lightweight productivity workspace allowing teams to filter, prioritize, and track sprints with zero-lag state updates and subtle motion feedback.',
  //   tech: ['React', 'Framer Motion', 'Node.js'],
  //   demoUrl: 'https://example.com',
  //   repoUrl: 'https://github.com/HenryTea',
  // },
]

export const CONTACT = {
  heading: 'CONTACT',
  description:
    'Have a project in mind, a front-end role, or just want to say hello? Fill out the form below and I will get back to you as soon as possible.',
  submitLabel: 'SUBMIT',
}
