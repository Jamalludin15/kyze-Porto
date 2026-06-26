export type SkillCategory = {
  id: string;
  name: string;
  items: Array<{ name: string; icon: string; label: string }>;
};

export type ProjectItem = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  demoUrl: string;
  image: string;
};

export type CertificateItem = {
  id: string;
  title: string;
  issuer: string;
  category: string;
  year: string;
  image: string;
  description: string;
  workName?: string;
};

export type ExperienceItem = {
  id: string;
  year: string;
  title: string;
  role: string;
  description: string;
  type: 'internship' | 'organization' | 'project';
  icon: string;
};
