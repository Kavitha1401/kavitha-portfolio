export interface ExperienceProject {
  id: string;
  name: string;
  subtitle: string;
  stack: string[];
  impactBadge: string;
  highlights: string[];
  storyNote: string;
  color: 'pink' | 'yellow' | 'blue' | 'sage' | 'peach';
}

export interface PersonalProject {
  id: string;
  name: string;
  tagline: string;
  stack: string[];
  highlights: string[];
  storyNote: string;
  color: 'pink' | 'yellow' | 'blue' | 'sage' | 'peach';
  sticker: string;
}

export interface SkillGroup {
  category: string;
  emoji: string;
  color: 'yellow' | 'sage' | 'blue' | 'pink' | 'peach';
  items: string[];
}

export interface DuckFact {
  id: string;
  title: string;
  fact: string;
  category: 'Architecture' | 'Impact' | 'Origin' | 'Craft';
  icon: string;
}

export const PROFILE = {
  name: 'B Kavitha',
  shortName: 'Kavitha',
  mascotName: 'Kavi the Duck',
  role: 'Backend Engineer | Python, FastAPI, PostgreSQL, REST APIs',
  tagline: 'Building resilient backend worlds, one clean API at a time.',
  location: 'Bengaluru, India',
  phone: '+91 8618363350',
  email: 'kavithareddy1401@gmail.com',
  linkedin: 'https://www.linkedin.com/in/b-kavitha-python-developer/',
  github: 'https://github.com/Kavitha1401',
  summary:
    'Backend-focused Full Stack Software Engineer with 2.5+ years of experience building production REST APIs and data layers using Python (FastAPI) and PostgreSQL. Strong in API design, database schema design, query optimization, role-based access control (RBAC), and system design. Sole owner of an enterprise finance platform from architecture to production support for 50+ concurrent users.',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    emoji: '🪶',
    color: 'yellow',
    items: ['Python', 'SQL', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Backend',
    emoji: '⚙️',
    color: 'blue',
    items: [
      'FastAPI',
      'Flask',
      'SQLAlchemy',
      'REST APIs',
      'Microservices',
      'Async Programming',
      'RBAC',
      'Authentication & Authorization',
    ],
  },
  {
    category: 'Databases',
    emoji: '🗄️',
    color: 'sage',
    items: [
      'PostgreSQL',
      'SQL Server',
      'Redis',
      'Query Optimization',
      'Schema Design',
      'pgvector',
      'ChromaDB',
    ],
  },
  {
    category: 'DevOps & Cloud',
    emoji: '☁️',
    color: 'peach',
    items: ['Docker', 'Git', 'GitHub Actions', 'CI/CD', 'AWS', 'Azure'],
  },
  {
    category: 'Frontend',
    emoji: '🎨',
    color: 'pink',
    items: ['React', 'Next.js', 'Material UI', 'Tailwind CSS', 'Chart.js'],
  },
  {
    category: 'AI Integration',
    emoji: '✨',
    color: 'yellow',
    items: ['Azure OpenAI', 'Retrieval-Augmented Generation (RAG)', 'LangChain'],
  },
];

export const EXPERIENCE = {
  role: 'Solution Developer',
  company: 'Tata Technologies Limited',
  location: 'Bengaluru, India',
  period: 'Aug 2024 – Present',
  projects: [
    {
      id: 'finsight',
      name: 'FinSight',
      subtitle: 'Enterprise Project Finance Management Platform',
      stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'Azure OpenAI'],
      impactBadge: 'Sole Owner · 50+ Users · ~40% Faster Queries',
      highlights: [
        'Architected a role-based FastAPI backend (async, SQLAlchemy ORM) for forecast management and variance analysis across 6 Lines of Business with organization- and project-level permissions.',
        'Redesigned the PostgreSQL schema and delivered 20+ REST APIs, improving average query performance by ~40% while supporting 50+ concurrent users.',
        'Built user invitation, audit logging, freeze-window, and export workflows as backend services.',
        'Integrated Azure OpenAI with RAG to auto-generate financial insights for KPI dashboards, reducing manual analysis by ~65%.',
        'Delivered React dashboards (Material UI, Chart.js) for quarterly analytics and forecast reports.',
        'Sole developer: owned system design, delivery, and production support; mentored junior developers on FastAPI best practices and code review.',
      ],
      storyNote:
        'Earned Champion of the Month and Project of the Quarter! My proudest solo architecture adventure.',
      color: 'pink',
    },
    {
      id: 'elite',
      name: 'Elite',
      subtitle: 'Enterprise Recognition & Rewards Platform',
      stack: ['Python', 'FastAPI', 'PostgreSQL', 'React'],
      impactBadge: '200+ Employees · 12+ APIs · ~50% Faster Reports',
      highlights: [
        'Built the FastAPI backend for nomination workflows with a multi-level approval hierarchy serving 200+ employees.',
        'Designed a normalized PostgreSQL schema and role-based permission model; delivered 12+ REST APIs powering live nomination and reporting dashboards.',
        'Automated approval-workflow transitions and optimized key queries, cutting report generation time by ~50%.',
      ],
      storyNote:
        'Turning multi-level approvals into smooth, joyful recognition moments for 200+ teammates.',
      color: 'yellow',
    },
    {
      id: 'fcatt',
      name: 'FCATT',
      subtitle: 'Fleet Cost & TCO Analysis Platform',
      stack: ['Python', 'FastAPI', 'React'],
      impactBadge: 'Lifecycle & TCO Forecasting Engine',
      highlights: [
        'Developed backend services using Python and FastAPI for fleet cost and Total Cost of Ownership (TCO) analysis.',
        'Implemented vehicle lifecycle calculations, business logic, and forecast-generation workflows.',
        'Built REST APIs supporting dynamic data retrieval, engineering calculations, and configurable analytical reporting.',
      ],
      storyNote:
        'Crunching vehicle lifecycle math and TCO forecasts with clean Python services.',
      color: 'blue',
    },
  ] as ExperienceProject[],
};

export const PERSONAL_PROJECTS: PersonalProject[] = [
  {
    id: 'tool-radar',
    name: 'Tool Radar',
    tagline: 'Async developer-tool trend radar across Reddit & Hacker News',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'Docker', 'AWS', 'GitHub Actions'],
    highlights: [
      'Built async FastAPI scrapers aggregating Reddit and Hacker News data; designed a weighted ranking algorithm (recency, upvote velocity, sentiment) across 15+ categories.',
      'Containerized with Docker and automated deployment to AWS via GitHub Actions CI/CD.',
    ],
    storyNote: 'Built because I wanted to spot cool dev tools before everyone else!',
    color: 'blue',
    sticker: '📡',
  },
  {
    id: 'cinevault',
    name: 'CineVault',
    tagline: 'Movie & TV discovery platform with watchlists and reviews',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'TMDB API'],
    highlights: [
      'Built a movie and TV discovery platform with search, watchlists, and reviews on a PostgreSQL data layer and TMDB API integration.',
    ],
    storyNote: 'Cozy weekend movie nights meet structured PostgreSQL watchlists.',
    color: 'pink',
    sticker: '🎬',
  },
  {
    id: 'skincare-rec',
    name: 'Skincare Recommendation System',
    tagline: 'Deep-learning skin analysis & product recommendation API',
    stack: ['Python', 'Flask', 'TensorFlow', 'Docker'],
    highlights: [
      'Built a Flask REST API serving an EfficientNet-B0 classifier trained on 10,000+ images (86% accuracy); reduced inference latency ~30%.',
    ],
    storyNote: 'Trained on 10,000+ images and tuned for snappy ~30% faster inference!',
    color: 'sage',
    sticker: '🧴',
  },
];

export const EDUCATION = {
  degree: 'B.E. in Information Science & Engineering',
  school: 'Bangalore Institute of Technology, Bengaluru',
  period: 'Dec 2020 – Jun 2024',
  cgpa: '9.36 / 10.0',
};

export const CERTIFICATIONS = [
  'Champion of the Month and Project of the Quarter (FinSight) — Tata Technologies Limited',
  'Deep Learning Specialization — DeepLearning.AI (Coursera)',
  'Data Analysis & Visualization — Prinston Smart Engineers',
];

export const DUCK_FACTS: DuckFact[] = [
  {
    id: 'fact-1',
    title: 'Sole Architect of FinSight',
    fact: 'Kavitha owned FinSight end-to-end — from PostgreSQL schema design & 20+ async FastAPI endpoints to React dashboards and production support for 50+ concurrent users!',
    category: 'Architecture',
    icon: '🏛️',
  },
  {
    id: 'fact-2',
    title: '40% Faster Queries',
    fact: 'By redesigning FinSight’s PostgreSQL schema and tuning queries, Kavitha boosted average query performance by ~40%.',
    category: 'Impact',
    icon: '⚡',
  },
  {
    id: 'fact-3',
    title: 'AI-Powered Insights (RAG)',
    fact: 'She integrated Azure OpenAI with Retrieval-Augmented Generation (RAG) to auto-generate KPI insights, cutting manual financial analysis by ~65%!',
    category: 'Impact',
    icon: '🤖',
  },
  {
    id: 'fact-4',
    title: 'Award-Winning Builder',
    fact: 'Won both "Champion of the Month" and "Project of the Quarter" at Tata Technologies Limited for FinSight.',
    category: 'Impact',
    icon: '🏆',
  },
  {
    id: 'fact-5',
    title: '9.36 CGPA Scholar',
    fact: 'Graduated with a 9.36 / 10.0 CGPA in Information Science & Engineering from Bangalore Institute of Technology (2020–2024).',
    category: 'Origin',
    icon: '🎓',
  },
  {
    id: 'fact-6',
    title: '200+ Employees on Elite',
    fact: 'Built Elite’s multi-level approval hierarchy and 12+ FastAPI endpoints serving 200+ employees — cutting report generation time by ~50%.',
    category: 'Craft',
    icon: '🌟',
  },
  {
    id: 'fact-7',
    title: '86% Accuracy Vision API',
    fact: 'Trained an EfficientNet-B0 skincare classifier on 10,000+ images (86% accuracy) and served it via Flask + Docker with ~30% lower inference latency.',
    category: 'Craft',
    icon: '🔬',
  },
  {
    id: 'fact-8',
    title: 'Tool Radar & CI/CD',
    fact: 'Built async FastAPI scrapers for Reddit & Hacker News with a weighted ranking algorithm across 15+ categories, deployed to AWS via Docker & GitHub Actions.',
    category: 'Architecture',
    icon: '📡',
  },
];
