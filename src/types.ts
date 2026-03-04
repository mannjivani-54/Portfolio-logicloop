import { StaticImageData } from 'next/image';

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  github?: string;
  category: 'AI' | 'Web' | 'SaaS' | 'UI/UX';
  image: string | StaticImageData;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Skill {
  name: string;
  level: number;
  category: string;
  icon?: string;
}
