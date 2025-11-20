
import { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: '核心指标' | '经济' | '政治' | '社会';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  details: string[]; // New field for extended content
  tags: string[];
  imageUrl: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string; // Used as Era/Phase title
  period: string;
  description: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: LucideIcon;
}
