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
  { value: '50K+', label: 'Concurrent WebSocket users' },
  { value: '100K+', label: 'Webhook events a day' },
  { value: '30%', label: 'Faster API responses' },
  { value: '5+', label: 'Years, three companies' },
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
  { label: 'Languages', items: ['Go', 'Node.js', 'TypeScript', 'Python', 'JavaScript'] },
  { label: 'Databases', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'] },
  { label: 'Cloud and DevOps', items: ['AWS', 'Kubernetes', 'Docker', 'CI/CD', 'Datadog', 'New Relic'] },
  { label: 'Messaging and APIs', items: ['Kafka', 'WebSocket', 'REST APIs', 'Webhooks', 'Microservices'] },
  { label: 'AI and GenAI', items: ['AI agents', 'RAG', 'LangChain', 'DeepEval', 'MCP', 'Vector databases', 'Claude Code', 'Codex'] },
]

/**
 * A project card. Work products describe the product from the company's public pages and state
 * my part in it (`mine`); side projects list their features (`points`).
 */
export type Project = {
  name: string
  title: string
  date: string
  blurb: string
  mine?: string
  points?: string[]
  tags: string[]
  links: { label: string; href: string }[]
}

export const workProjects: Project[] = [
  {
    name: 'heymarket-ai-agents',
    title: 'Heymarket AI agents',
    date: '2025 – now',
    blurb:
      'AI agents built into Heymarket’s business messaging. They draft replies from a company’s knowledge base, answer FAQs, book appointments and capture lead details into the CRM.',
    mine: 'Agents for sentiment analysis, intent detection, automated replies and CRM scheduling, which cut manual support work by 30%, plus the DeepEval pipelines that benchmark their accuracy.',
    tags: ['AI agents', 'LLMs', 'DeepEval', 'LangChain', 'Vector databases'],
    links: [
      { label: 'Customer service agent', href: 'https://www.heymarket.com/product/ai-customer-service-agent/' },
      { label: 'Sales agent', href: 'https://www.heymarket.com/product/ai-agent-for-sales/' },
    ],
  },
  {
    name: 'heymarket-automations',
    title: 'Heymarket Automations',
    date: '2025 – now',
    blurb:
      'Trigger-and-action workflows. Keywords, time delays, missed replies or CRM field changes send texts and emails, assign teammates or enrol contacts in campaigns, and outside systems can trigger them by webhook.',
    mine: 'Webhook processing for 100K+ events a day, and the Monday.com, n8n, Salesforce, HubSpot and Zapier integrations that connect messaging and automation across 10+ outside systems.',
    tags: ['Webhooks', 'Monday.com', 'n8n', 'Salesforce', 'HubSpot', 'Zapier'],
    links: [{ label: 'Automations', href: 'https://www.heymarket.com/product/automated-texting/' }],
  },
]

export const sideProjects: Project[] = [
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
    links: [{ label: 'Live demo', href: 'https://diagramly.in' }],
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
    links: [{ label: 'Source', href: 'https://github.com/itsamittomar/Network-Traffic-Analyser' }],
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
    links: [{ label: 'Source', href: 'https://github.com/itsamittomar/NoteSense' }],
  },
]
