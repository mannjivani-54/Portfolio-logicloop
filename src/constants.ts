import { Project, Experience, Skill } from './types';

// Import all images to ensure they are bundled by Vite
import img1 from './assets/1.png';
import img2 from './assets/2.png';
import img3 from './assets/3.png';
import img4 from './assets/4.jpg';
import img5 from './assets/5.gif';
import img6 from './assets/6.jpg';
import img7 from './assets/7.avif';
import img8 from './assets/8.jpg';
import img9 from './assets/9.png';
import img10 from './assets/10.png';
import img11 from './assets/11.gif';
import img12 from './assets/12.jpg';
import tugOfWarImg from './assets/tug-of-war.jpg';

export const PROJECTS: Project[] = [
  // AI PROJECTS
  {
    id: '1',
    title: 'AI Chatbot with RAG',
    description: 'A sophisticated chatbot using Retrieval-Augmented Generation to provide context-aware answers from custom documentation. This system leverages vector databases to store and retrieve relevant information, ensuring that the AI provides accurate and up-to-date responses based on specific knowledge bases. It features a seamless React frontend and a robust Node.js backend.',
    tech: ['OpenAI', 'LangChain', 'Pinecone', 'React'],
    category: 'AI',
    image: img1
  },
  {
    id: '2',
    title: 'Computer Vision Face Detection',
    description: 'Real-time face detection and emotion recognition system deployed as a web application. Using advanced convolutional neural networks, the system can identify multiple faces in a video stream and classify their emotional states in real-time. This project demonstrates high-performance inference on edge devices and web browsers.',
    tech: ['Python', 'TensorFlow', 'OpenCV', 'FastAPI'],
    category: 'AI',
    image: img2
  },
  {
    id: '3',
    title: 'Resume Analyzer NLP',
    description: 'Automated resume screening tool that extracts skills and matches candidates to job descriptions using NLP. It utilizes named entity recognition (NER) to identify key information such as work experience, education, and technical skills. The system provides a matching score to help recruiters quickly identify the most qualified candidates.',
    tech: ['Python', 'Spacy', 'NLTK', 'Flask'],
    category: 'AI',
    image: img3
  },
  {
    id: '4',
    title: 'Predictive Analytics Dashboard',
    description: 'Business intelligence dashboard with time-series forecasting for retail sales data. It uses historical data to predict future trends, allowing businesses to optimize inventory and marketing strategies. The dashboard features interactive visualizations built with D3.js and a responsive React interface.',
    tech: ['Scikit-learn', 'Pandas', 'D3.js', 'React'],
    category: 'AI',
    image: img4
  },

  // WEB PROJECTS
  {
    id: '5',
    title: 'Modern E-commerce Store',
    description: 'A high-performance e-commerce platform with a focus on user experience and speed. Features include a complex product filtering system, real-time inventory updates, and a secure checkout process. Built with a headless architecture for maximum flexibility.',
    tech: ['Next.js', 'Tailwind CSS', 'Stripe', 'Sanity'],
    category: 'Web',
    image: img5
  },
  {
    id: '6',
    title: 'Real-time Collaboration Tool',
    description: 'A web application that allows multiple users to work on the same document simultaneously. It uses WebSockets for instant synchronization and features a robust version control system to track changes over time. Ideal for remote teams.',
    tech: ['React', 'Node.js', 'Socket.io', 'Redis'],
    category: 'Web',
    image: img6
  },
  {
    id: '7',
    title: 'Interactive Learning Platform',
    description: 'An educational portal offering interactive courses and real-time progress tracking. It features a gamified learning experience with badges, leaderboards, and personalized study paths based on user performance.',
    tech: ['Vue.js', 'Firebase', 'GraphQL', 'Tailwind'],
    category: 'Web',
    image: img7
  },
  {
    id: '8',
    title: 'Creative Agency Portfolio',
    description: 'A visually stunning portfolio website for a creative agency, featuring complex animations and a unique layout. It focuses on storytelling through design and provides a seamless experience across all devices.',
    tech: ['React', 'Framer Motion', 'Three.js', 'GSAP'],
    category: 'Web',
    image: img8
  },

  // SAAS PROJECTS
  {
    id: '9',
    title: 'SaaS Project Management',
    description: 'A full-stack project management tool with real-time collaboration features. Built with Next.js and PostgreSQL, it offers task tracking, team management, and real-time updates via WebSockets. The application is designed for scalability and high performance in a professional environment.',
    tech: ['Next.js', 'Prisma', 'PostgreSQL', 'Socket.io'],
    category: 'SaaS',
    image: img9
  },
  {
    id: '10',
    title: 'Enterprise CRM Solution',
    description: 'A comprehensive Customer Relationship Management system designed for large enterprises. It features advanced lead tracking, automated sales pipelines, and deep integration with existing communication tools to streamline business processes.',
    tech: ['React', 'Node.js', 'AWS', 'PostgreSQL'],
    category: 'SaaS',
    image: img10
  },
  {
    id: '11',
    title: 'Cloud Billing & Invoicing',
    description: 'An automated billing platform that handles complex subscription models and international tax calculations. It provides detailed financial reporting and integrates seamlessly with major payment gateways for a frictionless experience.',
    tech: ['Next.js', 'Stripe API', 'Serverless', 'MongoDB'],
    category: 'SaaS',
    image: img11
  },
  {
    id: '12',
    title: 'Talent Acquisition Suite',
    description: 'A modern HR platform that simplifies the hiring process from job posting to onboarding. It features AI-powered candidate ranking, automated interview scheduling, and a collaborative portal for hiring managers.',
    tech: ['React', 'Python', 'FastAPI', 'PostgreSQL'],
    category: 'SaaS',
    image: img12
  },
  {
    id: '13',
    title: 'Tug of War - AI Edition',
    description: 'An interactive AI-powered game exploring the dynamics of competition and strategy. This project uses real-time physics and machine learning to simulate a tug-of-war experience where players can compete against adaptive AI models.',
    tech: ['React', 'TensorFlow.js', 'Matter.js', 'Framer Motion'],
    category: 'AI',
    image: tugOfWarImg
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
