export interface NavItem {
  id: string
  label: string
}

export interface ProjectItem {
  id: string
  title: string
  tagline: string
  summary: string
  features: string[]
  tech: string[]
  visualType: 'salamander' | 'brakdown' | 'automata'
  status?: string
  liveUrl?: string
  githubUrl?: string
}

export interface PullRequestItem {
  id: string
  title: string
  category: 'Maintenance' | 'Documentation' | 'Breaking Change'
  summary: string
  url: string
}

export interface SkillGroup {
  category: string
  items: string[]
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'contact', label: 'Contact' },
]

export const HERO_DATA = {
  name: 'CHARAN GOWDA M D',
  positioning: 'Software Engineer | Backend Developer | AI/ML Enthusiast',
  headline: 'Building software beyond the ordinary.',
  description:
    "I'm a Computer Science Engineering student passionate about backend systems, AI engineering, open-source software, and building meaningful products.",
  location: 'Bengaluru, India. Open to internships and engineering opportunities.',
  resumeUrl: '/resume.pdf',
  githubUrl: 'https://github.com/charangowdamd-cmd',
  linkedinUrl: 'https://www.linkedin.com/in/charan-gowda-m-d',
}

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm a Computer Science Engineering student who enjoys understanding how software works under the hood.",
  'My interests span backend development, artificial intelligence, developer tools, and open-source software.',
  'I enjoy turning ideas into working products, exploring complex technical problems, and contributing to projects that improve the developer ecosystem.',
  'I believe good engineering is not just about writing code, but understanding the problem, designing the right solution, and building something reliable.',
]

export const EXPERIENCE_DATA = {
  role: 'Software Engineering Intern',
  organization: 'Bharat Electronics Limited (BEL)',
  location: 'Bengaluru',
  period: 'July 2026 – August 2026',
  project: 'Offline PDF-Based RAG Assistant',
  bullets: [
    'Developed an offline Retrieval-Augmented Generation assistant for secure, air-gapped naval defence systems.',
    'Worked on PDF parsing and document chunking.',
    'Implemented semantic indexing and vector search using FAISS.',
    'Integrated locally hosted language models using Ollama.',
    'Explored open-weight embedding and language models for Ubuntu-based hardware.',
    'Prepared architecture and design documentation.',
  ],
  tech: ['Python', 'FastAPI', 'React', 'RAG', 'FAISS', 'Ollama'],
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'salamander',
    title: 'SALAMANDER',
    tagline: 'Coding practice & interview preparation platform',
    summary:
      'Interactive coding environment with Monaco editor, multi-language execution, and AI Socratic hints designed for focused technical interview preparation.',
    features: [
      'Monaco editor with Python & JavaScript execution',
      'AI Socratic hints without spoiling solutions',
      'Company-specific preparation & progress analytics',
      'Individual learner and admin dashboards',
    ],
    tech: ['React', 'Monaco Editor', 'Python', 'JavaScript', 'AI Hints'],
    visualType: 'salamander',
    status: 'Live',
    liveUrl: 'https://salamander-beige.vercel.app/',
    githubUrl: 'https://github.com/charangowdamd-cmd/Salamander',
  },
  {
    id: 'brakdown',
    title: 'BRAKDOWN',
    tagline: 'AI coding ROI & engineering analytics',
    summary:
      'Engineering intelligence platform measuring AI-assisted development impact across GitHub pull requests, code reviews, test outcomes, and retained code.',
    features: [
      'GitHub integration for PR & commit telemetry',
      'Review outcomes and test pass-rate correlation',
      'Retained code metrics vs. churn analysis',
      'Developer performance and ROI insights',
    ],
    tech: ['TypeScript', 'GitHub API', 'Analytics', 'Backend'],
    visualType: 'brakdown',
    status: 'In development',
  },
  {
    id: 'log-detector',
    title: 'CYBERSECURITY LOG PATTERN DETECTOR',
    tagline: 'Automata-based suspicious log analysis',
    summary:
      'Deterministic finite-automata rule engine that scans system and security log streams to flag anomalous sequences and intrusion patterns.',
    features: [
      'Rule-based detection powered by automata concepts',
      'Real-time pattern matching across structured logs',
      'Traceable state transitions for every alert',
    ],
    tech: ['Python', 'Automata', 'FastAPI (planned)', 'Security'],
    visualType: 'automata',
    status: 'FastAPI backend planned',
  },
]

export const OPEN_SOURCE_DATA = {
  ecosystem: 'Apache Maven',
  profileUrl: 'https://github.com/charangowdamd-cmd',
  summary:
    'Contributed 6 merged pull requests across the Apache Maven ecosystem—working inside a large, mature Java codebase through rigorous code reviews and debugging.',
  stats: [
    { label: 'Merged PRs', value: '6' },
    { label: 'Maintenance', value: '4' },
    { label: 'Documentation', value: '1' },
    { label: 'Breaking Change', value: '1' },
  ],
  pullRequests: [
    {
      id: 'pr-1',
      title: 'Maintenance & build hygiene update',
      category: 'Maintenance',
      summary: 'Refactored legacy build configuration and resolved static analysis warnings.',
      url: 'https://github.com/charangowdamd-cmd?tab=repositories',
    },
    {
      id: 'pr-2',
      title: 'Dependency & plugin maintenance fix',
      category: 'Maintenance',
      summary: 'Updated plugin internals and verified compatibility across Maven modules.',
      url: 'https://github.com/charangowdamd-cmd?tab=repositories',
    },
    {
      id: 'pr-3',
      title: 'Core test stability & edge-case fix',
      category: 'Maintenance',
      summary: 'Diagnosed intermittent test failure and hardened edge-case handling.',
      url: 'https://github.com/charangowdamd-cmd?tab=repositories',
    },
    {
      id: 'pr-4',
      title: 'Code cleanup & review-driven refactor',
      category: 'Maintenance',
      summary: 'Addressed maintainer review feedback to simplify internal helper paths.',
      url: 'https://github.com/charangowdamd-cmd?tab=repositories',
    },
    {
      id: 'pr-5',
      title: 'Developer & contributor documentation',
      category: 'Documentation',
      summary: 'Clarified module usage and edge-case behaviour in project docs.',
      url: 'https://github.com/charangowdamd-cmd?tab=repositories',
    },
    {
      id: 'pr-6',
      title: 'Breaking-change migration alignment',
      category: 'Breaking Change',
      summary: 'Updated affected call sites and tests for an upcoming API contract change.',
      url: 'https://github.com/charangowdamd-cmd?tab=repositories',
    },
  ] as PullRequestItem[],
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming',
    items: ['Python', 'Java', 'C', 'JavaScript'],
  },
  {
    category: 'Backend & Development',
    items: ['FastAPI', 'React', 'REST APIs'],
  },
  {
    category: 'AI & Machine Learning',
    items: ['RAG', 'Ollama', 'FAISS', 'Embeddings', 'LLMs'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Linux'],
  },
]

export const EDUCATION_DATA = {
  degree: 'Bachelor of Engineering, Computer Science Engineering',
  institution: 'Sai Vidya Institute of Technology',
  graduation: 'Expected graduation 2028',
  cgpa: 'CGPA 8.25',
}

export const CONTACT_DATA = {
  heading: "Let's build something meaningful.",
  email: 'charan.gowda@example.com',
  githubUrl: HERO_DATA.githubUrl,
  linkedinUrl: HERO_DATA.linkedinUrl,
}
