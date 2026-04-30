// Portfolio content for Muhammad Abubakar
// Edit this single file to update every section of the site.

export const profile = {
  name: 'Muhammad Abubakar',
  firstName: 'Muhammad',
  lastName: 'Abubakar',
  shortName: 'Abubakar',
  initials: 'MA',
  title: 'Software Engineer',
  subtitle: 'Web Developer crafting modern, responsive web experiences.',
  location: 'Muzaffarabad, Azad Kashmir, Pakistan',
  availability: 'Open to new opportunities',
  yearsExperience: '2+',
  tagline:
    'I build fast, accessible, and thoughtfully designed web applications — from interface to database.',
  about: [
    "I'm a Web Developer and Software Engineer focused on building responsive, high-quality web applications that feel great to use.",
    'My work spans the full stack — crafting interfaces with Tailwind CSS, wiring up APIs, handling authentication, and designing MongoDB schemas that scale. I care about clean code, performance, and the little details that separate a product from a prototype.',
    'Currently studying Computer Science at COMSATS University Islamabad, while working as a Web Developer at Solvixcore.',
  ],
  email: 'abubakarsayyab17@gmail.com',
  phone: '+92 312 6513112',
  whatsapp: 'https://wa.me/923126513112',
  linkedin: 'https://www.linkedin.com/in/muhammad-abubakar-552284285',
  github: 'https://github.com/',
  twitter: 'https://twitter.com/',
  resumeUrl: '#',
};

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const skills = {
  groups: [
    {
      title: 'Frontend',
      items: [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 92 },
        { name: 'JavaScript', level: 90 },
        { name: 'React', level: 85 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'Responsive Design', level: 95 },
      ],
    },
    {
      title: 'Backend',
      items: [
        { name: 'Node.js', level: 82 },
        { name: 'Express', level: 80 },
        { name: 'REST APIs', level: 85 },
        { name: 'Authentication', level: 82 },
      ],
    },
    {
      title: 'Database & Tools',
      items: [
        { name: 'MongoDB', level: 88 },
        { name: 'Git & GitHub', level: 85 },
        { name: 'Figma', level: 75 },
        { name: 'Postman', level: 80 },
      ],
    },
  ],
};

export const experience = [
  {
    id: 'exp-1',
    company: 'Solvixcore',
    role: 'Web Developer',
    period: 'Mar 2024 — Present',
    location: 'Ottawa, ON (Remote)',
    summary:
      'Building responsive web applications end-to-end. Shipping production features across frontend and backend with a focus on performance and UX.',
    highlights: [
      'Designed and shipped reusable UI components in React + Tailwind used across 4 internal products.',
      'Integrated third-party APIs and implemented JWT-based authentication flows.',
      'Optimized MongoDB queries and cut page load times by ~40% on key routes.',
      'Collaborated with designers to translate Figma specs pixel-perfectly into responsive layouts.',
    ],
  },
  {
    id: 'exp-2',
    company: 'Freelance',
    role: 'Frontend Developer',
    period: '2023 — 2024',
    location: 'Remote',
    summary:
      'Worked with small businesses and early-stage founders to launch marketing sites and dashboards.',
    highlights: [
      'Delivered 6+ client projects with 100% on-time launch rate.',
      'Built accessible, SEO-friendly landing pages that lifted conversion rates.',
      'Set up CI workflows and deployment pipelines on Vercel & Netlify.',
    ],
  },
];

export const education = [
  {
    id: 'edu-1',
    school: 'COMSATS University Islamabad',
    degree: 'Bachelor of Science, Computer Science',
    period: 'Mar 2022 — Jan 2026',
    detail:
      'Coursework in Data Structures, Algorithms, Databases, Web Engineering, and Software Design.',
  },
];

export const projects = [
  {
    id: 'p1',
    title: 'Lumen Analytics',
    category: 'SaaS Dashboard',
    year: '2025',
    description:
      'A realtime analytics dashboard for SMB marketing teams. Charts, funnels, and cohort analysis — all behind a single shareable link.',
    tech: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=crop',
    link: '#',
    accent: 'copper',
  },
  {
    id: 'p2',
    title: 'Kettle & Grain',
    category: 'E-commerce',
    year: '2024',
    description:
      'A storefront for a specialty coffee roaster. Stripe checkout, subscription boxes, and a CMS for the small team to manage stock.',
    tech: ['Next.js', 'Stripe', 'Sanity', 'Tailwind'],
    image:
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&q=80&auto=format&fit=crop',
    link: '#',
    accent: 'sage',
  },
  {
    id: 'p3',
    title: 'Notecraft',
    category: 'Productivity App',
    year: '2024',
    description:
      'A markdown-first note app with offline sync, tags, and keyboard-driven navigation. Built for people who write more than they click.',
    tech: ['React', 'IndexedDB', 'Express', 'JWT'],
    image:
      'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1200&q=80&auto=format&fit=crop',
    link: '#',
    accent: 'ink',
  },
  {
    id: 'p4',
    title: 'Studio Meridian',
    category: 'Agency Website',
    year: '2023',
    description:
      'A bespoke marketing site for a design studio. Editorial layouts, smooth scroll, and a case-study framework the team can extend.',
    tech: ['Next.js', 'Framer Motion', 'Tailwind'],
    image:
      'https://images.unsplash.com/photo-1545235617-9465d2a55698?w=1200&q=80&auto=format&fit=crop',
    link: '#',
    accent: 'amber',
  },
  {
    id: 'p5',
    title: 'Orbit Auth',
    category: 'Open Source',
    year: '2024',
    description:
      'A drop-in authentication starter with email/password, magic links, and role-based access. Used in a handful of weekend projects.',
    tech: ['Node.js', 'MongoDB', 'JWT', 'Argon2'],
    image:
      'https://images.unsplash.com/photo-1550439062-609e1531270e?w=1200&q=80&auto=format&fit=crop',
    link: '#',
    accent: 'copper',
  },
  {
    id: 'p6',
    title: 'Harbor CMS',
    category: 'Internal Tool',
    year: '2025',
    description:
      'A lightweight content manager for marketing teams — drafts, scheduled publishing, and a clean editor.',
    tech: ['React', 'Express', 'MongoDB'],
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80&auto=format&fit=crop',
    link: '#',
    accent: 'sage',
  },
];

export const testimonials = [
  {
    id: 't1',
    quote:
      "Abubakar has a rare eye for detail. He shipped our dashboard refactor two weeks ahead of schedule and the team hasn't stopped raving about it.",
    name: 'Imran Siddiqui',
    role: 'Engineering Lead, Solvixcore',
  },
  {
    id: 't2',
    quote:
      "He doesn't just write code — he asks the right questions first. Working with him felt like having a co-founder, not a contractor.",
    name: 'Ayesha Khan',
    role: 'Founder, Kettle & Grain',
  },
  {
    id: 't3',
    quote:
      'Clean handoff, thoughtful animations, and a frontend that actually respects the design system. A delight to work with.',
    name: 'Daniel Park',
    role: 'Product Designer, Studio Meridian',
  },
];

export const stats = [
  { label: 'Years Building', value: '2+' },
  { label: 'Projects Shipped', value: '20+' },
  { label: 'Happy Clients', value: '12' },
  { label: 'Cups of Chai', value: '∞' },
];

export const services = [
  {
    id: 's1',
    title: 'Web Applications',
    blurb:
      'End-to-end React + Node apps with authentication, APIs, and scalable MongoDB backends.',
  },
  {
    id: 's2',
    title: 'Landing & Marketing Sites',
    blurb:
      'Fast, SEO-friendly sites with thoughtful typography, motion, and conversion-focused copy.',
  },
  {
    id: 's3',
    title: 'UI Engineering',
    blurb:
      'Design-system work, component libraries, and translating Figma into pixel-perfect, accessible code.',
  },
  {
    id: 's4',
    title: 'Performance Audits',
    blurb:
      'Profiling, query optimization, and bundle-size reviews to make slow apps feel instant.',
  },
];
