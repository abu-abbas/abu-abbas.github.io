import rawEn from './cvData.en.json';
import rawId from './cvData.id.json';

export type Role = {
  title: string;
  period: string;
};

export type Experience = {
  company: string;
  roles: Role[];
  bullets: string[];
};

export type SkillGroup = {
  title: string;
  content: string;
};

export type Project = {
  title: string;
  description: string;
};

export type Labels = {
  experience: string;
  projects: string;
  contact: string;
  skills: string;
  education: string;
  interests: string;
};

export type CVData = {
  name: string;
  tagline: string;
  labels: Labels;
  education: { school: string; degree: string };
  contact: {
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    website: string;
  };
  experiences: Experience[];
  skillGroups: SkillGroup[];
  selectedProjects: Project[];
  interests: string[];
};

export type Lang = 'id' | 'en';

export const cvByLang: Record<Lang, CVData> = {
  id: rawId as CVData,
  en: rawEn as CVData,
};
