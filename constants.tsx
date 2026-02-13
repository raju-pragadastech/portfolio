
import { Project, SkillGroup, EducationItem, AchievementItem, ExperienceItem } from './types';

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'PragadasTech',
    role: 'Full Stack Engineer',
    period: '2022 — Present (2 Years)',
    description: 'Leading the development of scalable web and mobile architectures for a fast-paced startup environment.',
    achievements: [
      'Engineered a high-performance HRMS Portal using FastAPI and React.',
      'Developed and launched a cross-platform mobile ecosystem for global clients.',
      'Optimized backend API performance by 40% through Redis caching and query optimization.',
      'Mentored junior developers on best practices in Python and Clean Architecture.'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Enterprise HRMS Portal',
    description: 'A robust Human Resource Management System featuring employee onboarding, payroll automation, and performance tracking modules.',
    role: 'Lead Developer',
    technologies: ['React.js', 'FastAPI', 'PostgreSQL', 'Docker'],
    image: 'https://images.unsplash.com/photo-1554224155-1696413575b3?q=80&w=800&auto=format&fit=crop',
    repo: 'https://github.com/raju-pragadastech',
    link: '#'
  },
  {
    id: '2',
    title: 'Cross-Platform Mobile App',
    description: 'A feature-rich mobile application built for high performance and seamless user experience across iOS and Android.',
    role: 'Mobile Developer',
    technologies: ['Flutter', 'Dart', 'Firebase', 'REST API'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop',
    repo: 'https://github.com/raju-pragadastech',
    link: '#'
  },
  {
    id: '3',
    title: 'Global Abroad Consultant',
    description: 'A specialized platform for students seeking international education, managing applications, documentation, and university matching.',
    role: 'Full Stack Developer',
    technologies: ['React.js', 'Python', 'MySQL', 'Cloudinary'],
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
    repo: 'https://github.com/raju-pragadastech',
    link: '#'
  },
  {
    id: '4',
    title: 'E-commerce Ecosystem',
    description: 'A high-traffic online shopping platform with advanced search, real-time inventory, and secure payment gateway integration.',
    role: 'Backend Architect',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Stripe'],
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=800&auto=format&fit=crop',
    repo: 'https://github.com/raju-pragadastech',
    link: '#'
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Backend & APIs',
    skills: [
      { name: 'Python FastAPI', level: 95 },
      { name: 'RESTful Services', level: 90 },
      { name: 'Microservices', level: 80 },
      { name: 'Database Architecture', level: 85 }
    ]
  },
  {
    category: 'Frontend & Mobile',
    skills: [
      { name: 'React.js', level: 92 },
      { name: 'Flutter', level: 88 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Dart', level: 85 }
    ]
  },
  {
    category: 'Infra & Tools',
    skills: [
      { name: 'PostgreSQL', level: 90 },
      { name: 'Docker', level: 85 },
      { name: 'Git / CI/CD', level: 88 },
      { name: 'AWS', level: 75 }
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    institution: 'Kasireddy Narayan Reddy College of Engineering and Research',
    period: '2020 — 2024',
    achievements: [
      'Specialized in Computer Science & Engineering.',
      'Maintained consistent academic excellence.',
      'Led the software development cell.'
    ]
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'FastAPI Certified Developer',
    issuer: 'Python Software Foundation',
    date: '2023',
    description: 'Recognized for building high-performance APIs.'
  }
];

export const CONTACT_INFO = {
  email: 'rajugaddam0206@gmail.com',
  phone: '+91 63020 79475',
  location: 'Kphb, Hyderabad, Telangana, India',
  linkedin: 'https://linkedin.com/in/rajugaddam',
  github: 'https://github.com/raju-pragadastech',
  twitter: 'https://twitter.com/rajugaddam'
};
