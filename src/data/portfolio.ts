import digitalTwinImg from '@/assets/projects/digital-twin.jpg'
import sakhiImg from '@/assets/projects/sakhi.jpg'
import talentopsImg from '@/assets/projects/talentops.jpg'
import opDeskImg from '@/assets/projects/op-desk.jpg'
import knowledgePlatformImg from '@/assets/projects/knowledge-platform.jpg'
import aiJournalistImg from '@/assets/projects/ai-journalist.jpg'
import dlabsImg from '@/assets/projects/dlabs.jpg'
import aiResumeBuilderImg from '@/assets/projects/ai-resume-builder.jpg'
import clickGuardImg from '@/assets/projects/click-guard.jpg'
import medcyMarketingImg from '@/assets/projects/medcy-marketing.jpg'

export interface NavItem {
  label: string
  href: string
  shortcut: string
}

export interface SkillGroup {
  id: string
  title: string
  skills: string[]
}

export interface ProjectItem {
  id: string
  title: string
  category: 'AI Systems' | 'Healthcare Tech' | 'Full-Stack' | 'Growth'
  featured: boolean
  summary: string
  contribution: string
  technologies: string[]
  accentLabel: string
  image: string
}

export interface ExperienceItem {
  company: string
  role: string
  type: string
  period: string
  location: string
  highlights: string[]
}

export interface EducationItem {
  institution: string
  degree: string
  period: string
  score: string
  location: string
}

export interface CertificationGroup {
  issuer: string
  items: string[]
}

export const PROFILE = {
  name: 'Harshitha Kosana',
  shortName: 'Harshitha',
  greeting: "Hi, I’m Harshitha.",
  role: 'AI App Developer',
  location: 'Visakhapatnam, India',
  email: 'Harshithak2107@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harshitha-kosana-3bab663a6/',
  github: 'https://github.com/Harshitha965',
  languages: ['English', 'Telugu', 'Hindi'],
  heroHeadlinePrefix: 'I build ',
  heroHeadlineHighlight: 'AI applications',
  heroHeadlineSuffix: ' that solve real-world problems.',
  heroDescription:
    'I’m Harshitha, an AI App Developer working across LLMs, RAG, agentic workflows, and full-stack development. I enjoy turning ideas into useful applications, from AI-powered platforms to healthcare and business tools.',
  aboutParagraphs: [
    'AI App Developer with 5 months of industry experience building LLM, SLM, RAG, Hybrid RAG, and agentic workflow applications alongside modern web systems.',
    'Strong foundation in system design, REST APIs (FastAPI, NestJS), PostgreSQL/Supabase, React, and healthcare tech workflows including LIMS, HIMS, and ABDM integration.'
  ],
  focusPillars: [
    {
      title: 'LLMs, SLMs & RAG',
      detail: 'Hybrid retrieval pipelines, vector search, and grounded conversational AI.'
    },
    {
      title: 'Agentic & Knowledge Flows',
      detail: 'Expert knowledge extraction, reasoning capture, and workflow automation.'
    },
    {
      title: 'Full-Stack & APIs',
      detail: 'React, Next.js, TypeScript, FastAPI, NestJS, and Supabase/PostgreSQL.'
    },
    {
      title: 'Healthcare Tech',
      detail: 'LIMS and HIMS workflows, regulatory compliance, and ABDM integration.'
    }
  ]
} as const

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about', shortcut: 'a' },
  { label: 'Skills', href: '#skills', shortcut: 's' },
  { label: 'Projects', href: '#projects', shortcut: 'p' },
  { label: 'Experience', href: '#experience', shortcut: 'e' },
  { label: 'Contact', href: '#contact', shortcut: 'c' }
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai',
    title: 'AI & Generative AI',
    skills: [
      'LLMs',
      'SLMs',
      'RAG',
      'Hybrid RAG',
      'Agentic Workflows',
      'AI Chatbots',
      'Prompt Engineering',
      'Vector Search',
      'Knowledge Extraction'
    ]
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    skills: ['Python', 'FastAPI', 'NestJS', 'Node.js', 'REST APIs', 'API Integration', 'API Testing', 'Flask']
  },
  {
    id: 'frontend',
    title: 'Frontend & Web',
    skills: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'Vite']
  },
  {
    id: 'database',
    title: 'Database & Data',
    skills: ['Supabase', 'PostgreSQL', 'SQL', 'Database Design']
  },
  {
    id: 'tools',
    title: 'Tools & Engineering',
    skills: ['Git', 'GitHub', 'System Design', 'Workflow Automation', 'Agile Development']
  }
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'digital-twin',
    title: 'Digital Twin Platform',
    category: 'AI Systems',
    featured: true,
    accentLabel: 'Knowledge & Reasoning',
    summary:
      'AI-driven Digital Twin system for capturing expert knowledge, reasoning patterns, communication style, and decision-making context.',
    contribution:
      'Contributed to knowledge representation, vector search, RAG pipelines, and prompt engineering.',
    technologies: ['LLMs', 'SLMs', 'RAG', 'Vector Search', 'Knowledge Representation', 'Prompt Engineering'],
    image: digitalTwinImg
  },
  {
    id: 'sakhi',
    title: 'Sakhi – AI Healthcare Assistant',
    category: 'Healthcare Tech',
    featured: true,
    accentLabel: 'Hybrid RAG Architecture',
    summary:
      'AI healthcare assistant built for accurate medical knowledge retrieval and context-aware response generation.',
    contribution:
      'Enhanced the existing hierarchical RAG architecture into a hybrid RAG approach to improve retrieval and responses.',
    technologies: ['LLMs', 'SLMs', 'Hybrid RAG', 'Vector Search', 'Prompt Engineering'],
    image: sakhiImg
  },
  {
    id: 'talentops',
    title: 'TalentOps – Workforce Management Platform',
    category: 'Full-Stack',
    featured: true,
    accentLabel: 'Full-Stack + AI Workflows',
    summary:
      'Workforce management platform combining task workflows and landing pages with LLM, SLM, and RAG capabilities.',
    contribution:
      'Worked across frontend, backend, UI, task workflows, landing pages, and AI model integration.',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'LLMs', 'SLMs', 'RAG'],
    image: talentopsImg
  },
  {
    id: 'op-desk',
    title: 'OP Desk – Health Information Management System (HIMS)',
    category: 'Healthcare Tech',
    featured: true,
    accentLabel: 'ABDM Milestone 1',
    summary:
      'Health Information Management System built around clinical workflows, regulatory compliance, and ABDM standards.',
    contribution:
      'Worked on healthcare workflows, compliance, and ABDM integration, including ABDM Integration – Milestone 1.',
    technologies: ['Node.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'Supabase', 'JWT', 'Axios', 'ABDM APIs'],
    image: opDeskImg
  },
  {
    id: 'knowledge-platform',
    title: 'AI-Powered Knowledge & Conversational Platform',
    category: 'AI Systems',
    featured: true,
    accentLabel: 'Context-Aware Retrieval',
    summary:
      'AI platform focused on structured knowledge capture and context-aware conversational assistance.',
    contribution:
      'Contributed to RAG-based retrieval, AI workflows, prompt engineering, and AI integration.',
    technologies: ['RAG', 'LLMs', 'Agentic Workflows', 'Prompt Engineering'],
    image: knowledgePlatformImg
  },
  {
    id: 'ai-journalist',
    title: 'AI Journalist – Expert Knowledge Extraction System',
    category: 'AI Systems',
    featured: true,
    accentLabel: 'Expert Elicitation',
    summary:
      'Conversational system for systematically extracting structured expertise and decision-making insights from domain experts.',
    contribution:
      'Built conversational workflows using LLMs, SLMs, RAG, prompt engineering, and knowledge extraction.',
    technologies: ['LLMs', 'SLMs', 'Conversational AI', 'RAG', 'Prompt Engineering', 'Knowledge Extraction'],
    image: aiJournalistImg
  },
  {
    id: 'dlabs',
    title: 'DLabs – Laboratory Information Management System (LIMS)',
    category: 'Healthcare Tech',
    featured: false,
    accentLabel: 'Clinical Lab Workflows',
    summary:
      'Laboratory Information Management System supporting structured diagnostic operations and lab workflows.',
    contribution: 'Contributed to feature enhancements, workflow improvements, and UI development.',
    technologies: ['React', 'TypeScript', 'PostgreSQL', 'Supabase', 'REST APIs'],
    image: dlabsImg
  },
  {
    id: 'ai-resume-builder',
    title: 'AI-Powered Resume Builder',
    category: 'AI Systems',
    featured: false,
    accentLabel: 'NLP & ATS Templates',
    summary:
      'AI-assisted resume builder with ATS-oriented templates and guided content generation.',
    contribution:
      'Developed ATS-oriented templates and functionality for generating and updating resume content.',
    technologies: ['Python', 'NLP', 'Flask', 'HTML', 'CSS'],
    image: aiResumeBuilderImg
  },
  {
    id: 'click-guard',
    title: 'Click Guard AI',
    category: 'Full-Stack',
    featured: false,
    accentLabel: 'Link Threat Detection',
    summary:
      'Web application designed to detect suspicious links and help protect users from cyber threats.',
    contribution: 'Collaborated on web application development and suspicious-link detection features.',
    technologies: ['Python', 'HTML', 'CSS', 'AI'],
    image: clickGuardImg
  },
  {
    id: 'medcy-marketing',
    title: 'Performance Marketing – Medcy Health Tech',
    category: 'Growth',
    featured: false,
    accentLabel: 'Healthcare Outreach',
    summary:
      'Healthcare client acquisition and digital growth initiatives for clinics, doctors, and health-tech outreach.',
    contribution:
      'Led messaging, clinic/doctor and LinkedIn outreach, lead generation, landing-page audits, and campaign planning.',
    technologies: ['Marketing Strategy', 'Landing-Page Audits', 'Lead Generation', 'Campaign Planning'],
    image: medcyMarketingImg
  }
]

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Ottobon Professional Services Pvt. Ltd.',
    role: 'AI App Developer Intern',
    type: 'Paid Internship',
    period: 'Dec 2025 – Apr 2026',
    location: 'Visakhapatnam, India',
    highlights: [
      'Developed AI apps using LLMs, SLMs, RAG, Hybrid RAG, conversational AI, and agentic workflows.',
      'Contributed to system design, application architecture, frontend UI, and backend API integration.',
      'Worked on knowledge extraction, prompt engineering, and context-aware expert knowledge systems.',
      'Built and tested REST APIs with FastAPI and NestJS alongside Supabase, PostgreSQL, and database design.',
      'Worked on healthcare LIMS and HIMS workflows, regulatory compliance, and ABDM integration.',
      'Contributed to healthcare client marketing strategy, messaging, clinic/doctor outreach, and lead generation.'
    ]
  }
]

export const EDUCATION: EducationItem = {
  institution: "Vignan’s Institute of Engineering for Women",
  degree: 'B.Tech in Artificial Intelligence and Machine Learning',
  period: '2022 – 2026',
  score: '70.57%',
  location: 'Visakhapatnam, India'
}

export const CERTIFICATIONS: CertificationGroup[] = [
  {
    issuer: 'Anthropic',
    items: [
      'Claude Certified Developer Foundation',
      'Claude Certified Architect Foundation',
      'Claude Certified Associate Foundation'
    ]
  },
  {
    issuer: 'NPTEL',
    items: ['Database Management Systems (DBMS)']
  },
  {
    issuer: 'SWAYAM',
    items: ['Programming in Java']
  },
  {
    issuer: 'Infosys Springboard',
    items: ['Software Engineering and Agile Software Development']
  },
  {
    issuer: 'Great Learning',
    items: ['Natural Language Processing']
  },
  {
    issuer: 'ExcelR',
    items: ['Artificial Intelligence and Machine Learning']
  }
]
