import { Project, Experience, Skill } from './types';

// Projects image URLs (Curated High-Quality Assets)
const AI_IMAGE_1 = "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"; // AI Chatbot
const AI_IMAGE_2 = "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&q=80&w=800"; // Computer Vision
const AI_IMAGE_3 = "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800"; // NLP
const AI_IMAGE_4 = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"; // Analytics

const WEB_IMAGE_1 = "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=800"; // E-commerce
const WEB_IMAGE_2 = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800"; // Collaboration
const WEB_IMAGE_3 = "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800"; // Learning
const WEB_IMAGE_4 = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"; // Agency

const SAAS_IMAGE_1 = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"; // Project Mgmt
const SAAS_IMAGE_2 = "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"; // CRM
const SAAS_IMAGE_3 = "https://images.unsplash.com/photo-1454165833767-027508496b41?auto=format&fit=crop&q=80&w=800"; // Billing
const SAAS_IMAGE_4 = "https://images.unsplash.com/photo-1521737706045-51234574c86e?auto=format&fit=crop&q=80&w=800"; // Talent
const TUG_WAR_IMAGE = "https://images.unsplash.com/photo-1551818255-e6e10975bc17?auto=format&fit=crop&q=80&w=800"; // Tug of War

export const PROJECTS: Project[] = [
  // AI PROJECTS
  {
    id: '1',
    title: 'AI Chatbot with RAG',
    description: 'A sophisticated chatbot using Retrieval-Augmented Generation to provide context-aware answers from custom documentation. This system leverages vector databases to store and retrieve relevant information, ensuring that the AI provides accurate and up-to-date responses based on specific knowledge bases. It features a seamless React frontend and a robust Node.js backend.',
    tech: ['OpenAI', 'LangChain', 'Pinecone', 'React'],
    category: 'AI',
    image: AI_IMAGE_1
  },
  {
    id: '2',
    title: 'Computer Vision Face Detection',
    description: 'Real-time face detection and emotion recognition system deployed as a web application. Using advanced convolutional neural networks, the system can identify multiple faces in a video stream and classify their emotional states in real-time. This project demonstrates high-performance inference on edge devices and web browsers.',
    tech: ['Python', 'TensorFlow', 'OpenCV', 'FastAPI'],
    category: 'AI',
    image: AI_IMAGE_2
  },
  {
    id: '3',
    title: 'Resume Analyzer NLP',
    description: 'Automated resume screening tool that extracts skills and matches candidates to job descriptions using NLP. It utilizes named entity recognition (NER) to identify key information such as work experience, education, and technical skills. The system provides a matching score to help recruiters quickly identify the most qualified candidates.',
    tech: ['Python', 'Spacy', 'NLTK', 'Flask'],
    category: 'AI',
    image: AI_IMAGE_3
  },
  {
    id: '4',
    title: 'Predictive Analytics Dashboard',
    description: 'Business intelligence dashboard with time-series forecasting for retail sales data. It uses historical data to predict future trends, allowing businesses to optimize inventory and marketing strategies. The dashboard features interactive visualizations built with D3.js and a responsive React interface.',
    tech: ['Scikit-learn', 'Pandas', 'D3.js', 'React'],
    category: 'AI',
    image: AI_IMAGE_4
  },

  // WEB PROJECTS
  {
    id: '5',
    title: 'Modern E-commerce Store',
    description: 'A high-performance e-commerce platform with a focus on user experience and speed. Features include a complex product filtering system, real-time inventory updates, and a secure checkout process. Built with a headless architecture for maximum flexibility.',
    tech: ['Next.js', 'Tailwind CSS', 'Stripe', 'Sanity'],
    category: 'Web',
    image: WEB_IMAGE_1
  },
  {
    id: '6',
    title: 'Real-time Collaboration Tool',
    description: 'A web application that allows multiple users to work on the same document simultaneously. It uses WebSockets for instant synchronization and features a robust version control system to track changes over time. Ideal for remote teams.',
    tech: ['React', 'Node.js', 'Socket.io', 'Redis'],
    category: 'Web',
    image: WEB_IMAGE_2
  },
  {
    id: '7',
    title: 'Interactive Learning Platform',
    description: 'An educational portal offering interactive courses and real-time progress tracking. It features a gamified learning experience with badges, leaderboards, and personalized study paths based on user performance.',
    tech: ['Vue.js', 'Firebase', 'GraphQL', 'Tailwind'],
    category: 'Web',
    image: WEB_IMAGE_3
  },
  {
    id: '8',
    title: 'Creative Agency Portfolio',
    description: 'A visually stunning portfolio website for a creative agency, featuring complex animations and a unique layout. It focuses on storytelling through design and provides a seamless experience across all devices.',
    tech: ['React', 'Framer Motion', 'Three.js', 'GSAP'],
    category: 'Web',
    image: WEB_IMAGE_4
  },

  // SAAS PROJECTS
  {
    id: '9',
    title: 'SaaS Project Management',
    description: 'A full-stack project management tool with real-time collaboration features. Built with Next.js and PostgreSQL, it offers task tracking, team management, and real-time updates via WebSockets. The application is designed for scalability and high performance in a professional environment.',
    tech: ['Next.js', 'Prisma', 'PostgreSQL', 'Socket.io'],
    category: 'SaaS',
    image: SAAS_IMAGE_1
  },
  {
    id: '10',
    title: 'Enterprise CRM Solution',
    description: 'A comprehensive Customer Relationship Management system designed for large enterprises. It features advanced lead tracking, automated sales pipelines, and deep integration with existing communication tools to streamline business processes.',
    tech: ['React', 'Node.js', 'AWS', 'PostgreSQL'],
    category: 'SaaS',
    image: SAAS_IMAGE_2
  },
  {
    id: '11',
    title: 'Cloud Billing & Invoicing',
    description: 'An automated billing platform that handles complex subscription models and international tax calculations. It provides detailed financial reporting and integrates seamlessly with major payment gateways for a frictionless experience.',
    tech: ['Next.js', 'Stripe API', 'Serverless', 'MongoDB'],
    category: 'SaaS',
    image: SAAS_IMAGE_3
  },
  {
    id: '12',
    title: 'Talent Acquisition Suite',
    description: 'A modern HR platform that simplifies the hiring process from job posting to onboarding. It features AI-powered candidate ranking, automated interview scheduling, and a collaborative portal for hiring managers.',
    tech: ['React', 'Python', 'FastAPI', 'PostgreSQL'],
    category: 'SaaS',
    image: SAAS_IMAGE_4
  },
  {
    id: '13',
    title: 'Tug of War - AI Edition',
    description: 'An interactive AI-powered game exploring the dynamics of competition and strategy. This project uses real-time physics and machine learning to simulate a tug-of-war experience where players can compete against adaptive AI models.',
    tech: ['React', 'TensorFlow.js', 'Matter.js', 'Framer Motion'],
    category: 'AI',
    image: TUG_WAR_IMAGE
  }
];

export const SKILLS: Skill[] = [
  // AI
  { name: 'Python', level: 95, category: 'AI' },
  { name: 'TensorFlow', level: 85, category: 'AI' },
  { name: 'PyTorch', level: 80, category: 'AI' },
  // WEB
  { name: 'React', level: 90, category: 'Web' },
  { name: 'Next.js', level: 85, category: 'Web' },
  { name: 'Node.js', level: 80, category: 'Web' },
  // DATABASE
  { name: 'Supabase', level: 80, category: 'Database' },
  { name: 'PostgreSQL', level: 75, category: 'Database' },
  { name: 'MongoDB', level: 80, category: 'Database' }
];

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    company: 'Logic Loop',
    role: 'AI Engineer (Harsh)',
    period: '2023 - Present',
    description: [
      'Specializing in Large Language Models (LLMs) and Generative AI.',
      'Developed custom RAG pipelines for enterprise-level data retrieval.',
      'Fine-tuned open-source models for specific domain tasks with high accuracy.'
    ]
  },
  {
    id: '2',
    company: 'Logic Loop',
    role: 'Full Stack Developer (Mann)',
    period: '2023 - Present',
    description: [
      'Building scalable web architectures using Next.js and Node.js.',
      'Designed and implemented complex database schemas for high-traffic apps.',
      'Focused on creating seamless, responsive user interfaces with modern CSS.'
    ]
  }
];
