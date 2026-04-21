import type { ComponentType, SVGProps } from 'react';

export type ThemeMode = 'light' | 'dark';

export interface NavItem {
  label: string;
  path: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface SkillItem {
  title: string;
  description: string;
  level: number;
  category: 'Tech' | 'Data' | 'Soft skills';
  tools: string[];
}

export interface ServiceItem {
  title: string;
  excerpt: string;
  details: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export interface CvExperience {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface CvEducation {
  title: string;
  school: string;
  period: string;
  summary: string;
}

export interface CvCertification {
  name: string;
  issuer: string;
  year: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  context: string;
}

export interface MediaItem {
  type: 'image' | 'video';
  title: string;
  src: string;
  poster?: string;
  description: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  problem: string;
  solution: string;
  impact: string[];
  category: string;
  year: string;
  technologies: string[];
  image: string;
  media: MediaItem[];
  featured?: boolean;
  links: {
    demo: string;
    repository?: string;
  };
}

export interface UserProfile {
  fullName: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  availability: string;
  bio: string;
}
