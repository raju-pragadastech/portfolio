
export interface Project {
  id: string;
  title: string;
  description: string;
  role: string;
  technologies: string[];
  image: string;
  link?: string;
  repo?: string;
  impact?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
  logo?: string;
}

export interface SkillGroup {
  category: string;
  skills: { name: string; level: number }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  achievements: string[];
}

export interface AchievementItem {
  title: string;
  issuer: string;
  date: string;
  description: string;
  icon?: string;
}
