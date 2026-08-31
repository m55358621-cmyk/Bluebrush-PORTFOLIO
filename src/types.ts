export type ProjectCategory = 'ALL' | 'LOGOS' | 'SOCIAL MEDIA' | 'FLYERS' | 'BANNERS' | 'BRANDING';

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  categoryLabel: string;
  description: string;
  fullDescription: string;
  client: string;
  year: string;
  tools: string[];
  colorPalette: string[];
  imageUrl: string;
  additionalImages?: string[];
  aspectRatio: 'portrait' | 'landscape' | 'square';
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: string;
  popular?: boolean;
}

export interface SkillItem {
  name: string;
  level: number;
  category: 'core' | 'tool';
}

export interface SoftwareItem {
  name: string;
  label: string;
  color: string;
  bgColor: string;
  iconType: 'photoshop' | 'canva' | 'illustrator' | 'picsart' | 'capcut' | 'figma' | 'pinterest' | 'indesign';
}

export interface ExperienceItem {
  year: string;
  role: string;
  organization: string;
  points: string[];
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  platform: string;
  rating: number;
  comment: string;
  avatar: string;
  project: string;
}
