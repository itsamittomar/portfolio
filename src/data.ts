// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Amit Singh Tomar',
  handle: 'ast',
  role: 'Backend Developer',
  location: 'Mumbai, India',
  status: 'Open to new roles',
  tagline: 'I build the backend that keeps real-time systems standing.',
  summary:
    'Backend developer with 5+ years of Go and Node.js across business messaging, fintech lending and banking ETL. Lately most of my time goes into production AI agents and RAG systems.',
  email: 'amitsingh10d@gmail.com',
  linkedin: 'https://www.linkedin.com/in/amit-singh-tomar-85539a147/',
  github: 'https://github.com/itsamittomar',
  resume: './Amit_Singh_Tomar_Resume.pdf',
}

export const metrics = [
  { key: 'ws.concurrent_users', value: '50K+', note: 'WebSocket messaging at Heymarket' },
  { key: 'webhooks.events_per_day', value: '100K+', note: 'Webhook processing pipeline' },
  { key: 'api.response_time', value: '−30%', note: 'After optimising Go services' },
  { key: 'career.years', value: '5+', note: 'Across three companies' },
]

export const about = {
  paragraphs: [
    'I work on the parts of a product nobody sees until they break: APIs, message pipelines, integrations and the databases underneath them. At Heymarket I build real-time messaging in Go that holds 50,000+ concurrent WebSocket users on AWS and Kubernetes, with Kafka carrying the events.',
    'Before that I built lending services at FlexiLoans and banking ETL pipelines at Tata Consultancy Services. Today a growing share of my work is AI engineering: agents for sentiment analysis, intent detection and auto-replies, RAG applications, and evaluation pipelines with DeepEval, LangChain and MCP.',
  ],
  focus: [
    'Backend API development and optimisation',
    'Microservices architecture',
    'Cloud infrastructure and DevOps',
    'Real-time systems and event streaming',
    'AI agents, RAG and LLM evaluation',
  ],
  education: {
    degree: 'B.Tech, Computer Science & Engineering',
    school: 'AKTU, Ghaziabad',
    years: '2016 – 2020',
  },
}

export type Job = {
  company: string
  role: string
  period: string
  short: string
  place: string
  bullets: string[]
  tech: string[]
}

export const jobs: Job[] = [
  {
    company: 'Heymarket',
    role: 'Backend Developer',
    period: 'Jan 2025 – Present',
    short: '2025–now',
    place: 'Remote',
    bullets: [
      'Designed and built the Monday.com and n8n integrations from scratch: architecture, authentication, webhook flows and deployment.',
      'Optimised Go backend services and APIs, cutting response times by 30% and raising real-time messaging throughput.',
      'Built WebSocket messaging for 50,000+ concurrent users and webhook processing that handles 100K+ events a day.',
      'Integrated Salesforce, HubSpot, Zapier, Monday.com, n8n and others, connecting messaging and automation across 10+ external systems.',
      'Tuned PostgreSQL queries and indexes, reducing query execution time by 30%.',
      'Built AI agents for sentiment analysis, intent detection, automated replies and CRM scheduling, reducing manual support workload by 30%.',
      'Developed a New Relic MCP log and APM analyser for automated root-cause analysis.',
      'Evaluated LLM features with DeepEval, LangChain and vector databases, with automated pipelines that benchmark agent accuracy and reliability.',
    ],
    tech: ['Go', 'WebSocket', 'Webhooks', 'PostgreSQL', 'DeepEval', 'LangChain', 'New Relic MCP', 'Python', 'n8n'],
  },
  {
    company: 'FlexiLoans',
    role: 'Software Development Engineer 2',
    period: 'Aug 2022 – Jan 2025',
    short: '2022–25',
    place: 'Mumbai, India',
    bullets: [
      'Built backend services in Node.js, TypeScript and Go for core lending workflows and high-volume financial operations.',
      'Designed REST APIs for customer credit information and an Auto-Reject capability, contributing to 18% and 11% increases in lead generation.',
      'Launched a Customer Dashboard and its backend APIs, reducing support queries by 30% for 10,000+ active users.',
      'Integrated SETU and Perfios APIs processing 100,000+ data points a month, and administered Kafka clusters for real-time event streaming.',
      'Automated deployments on Kubernetes with Datadog and AWS EventBridge monitoring, cutting technical debt by 25%; a Next.js migration sped up the development cycle by 30%.',
    ],
    tech: ['Node.js', 'TypeScript', 'Go', 'Kafka', 'Kubernetes', 'Datadog', 'EventBridge', 'Next.js'],
  },
  {
    company: 'Tata Consultancy Services',
    role: 'System Engineer',
    period: 'Oct 2020 – Jun 2022',
    short: '2020–22',
    place: 'Bangalore, India',
    bullets: [
      'Designed, built and tested ETL pipelines for banking projects across Home Loan, Home Savings and Consumer Loan portfolios.',
      'Wrote Go services and microservices for ETL orchestration and data validation, with REST APIs to trigger jobs and expose pipeline metrics.',
    ],
    tech: ['Go', 'ETL', 'REST APIs', 'Microservices'],
  },
]

export const stack = [
  { dir: 'languages', items: ['Go', 'Node.js', 'TypeScript', 'Python', 'JavaScript'] },
  { dir: 'data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'] },
  { dir: 'cloud', items: ['AWS', 'Kubernetes', 'Docker', 'CI/CD', 'Datadog', 'New Relic'] },
  { dir: 'messaging', items: ['Kafka', 'WebSocket', 'REST APIs', 'Webhooks', 'Microservices'] },
  { dir: 'ai', items: ['AI agents', 'RAG', 'LangChain', 'DeepEval', 'MCP', 'Vector databases', 'Claude Code', 'Codex'] },
]

export const projects = [
  {
    name: 'diagramly',
    title: 'Diagramly',
    date: '2026-03',
    blurb:
      'A full-stack AI tool that turns plain English into architecture diagrams, designs database schemas visually, and answers questions over your documents with RAG.',
    points: [
      'Plain-English description to Mermaid flowchart',
      'Visual schema designer rendered as ER diagrams',
      'Document Q&A with vector search and an LLM',
    ],
    tags: ['AI/LLM', 'RAG', 'Mermaid.js', 'Vector search', 'Full-stack'],
    link: { label: 'Live demo', href: 'https://diagramly.in' },
  },
  {
    name: 'network-traffic-analyser',
    title: 'Network Traffic Analyser',
    date: '2025-06',
    blurb:
      'A real-time network packet analyser written in Go, with protocol-level insight and a live dashboard.',
    points: [
      'Live packet capture',
      'TCP, UDP, ICMP, IPv4 and IPv6 analysis',
      'Auto-refreshing stats dashboard',
      'Top talkers and protocol distribution',
    ],
    tags: ['Go', 'Network programming', 'Real-time analytics'],
    link: { label: 'Source', href: 'https://github.com/itsamittomar/Network-Traffic-Analyser' },
  },
  {
    name: 'notesense',
    title: 'NoteSense',
    date: '2025-01',
    blurb:
      'An AI note-taking app that combines voice-to-text, intelligent search, mind maps, Kanban boards and automatic summaries.',
    points: [
      'Secure authentication and full CRUD',
      'Voice-to-text and multimedia notes',
      'AI-powered search',
      'Mind maps, Kanban and smart tagging',
    ],
    tags: ['React', 'AI integration', 'Framer Motion', 'DnD'],
    link: { label: 'Source', href: 'https://github.com/itsamittomar/NoteSense' },
  },
]
