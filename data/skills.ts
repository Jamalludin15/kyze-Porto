import type { SkillCategory } from '@/types';

export const skills: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Bahasa Pemrograman',
    items: [
      { name: 'Python', icon: 'python', label: 'Python' },
      { name: 'JavaScript', icon: 'javascript', label: 'JavaScript' },
      { name: 'PHP', icon: 'php', label: 'PHP' },
      { name: 'Java', icon: 'java', label: 'Java' }
    ]
  },
  {
    id: 'ai',
    name: 'AI & Data Science',
    items: [
      { name: 'TensorFlow', icon: 'tensor', label: 'TensorFlow' },
      { name: 'PyTorch', icon: 'pytorch', label: 'PyTorch' },
      { name: 'Scikit-Learn', icon: 'scikit', label: 'Scikit-Learn' },
      { name: 'OpenCV', icon: 'opencv', label: 'OpenCV' },
      { name: 'Pandas', icon: 'pandas', label: 'Pandas' }
    ]
  },
  {
    id: 'backend',
    name: 'Backend Development',
    items: [
      { name: 'Node.js', icon: 'nodejs', label: 'Node.js' },
      { name: 'Express.js', icon: 'express', label: 'Express.js' },
      { name: 'FastAPI', icon: 'fastapi', label: 'FastAPI' }
    ]
  },
  {
    id: 'database',
    name: 'Database',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql', label: 'PostgreSQL' },
      { name: 'MySQL', icon: 'mysql', label: 'MySQL' },
      { name: 'MongoDB', icon: 'mongodb', label: 'MongoDB' }
    ]
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps',
    items: [
      { name: 'AWS EC2', icon: 'aws', label: 'AWS EC2' },
      { name: 'AWS RDS', icon: 'aws', label: 'AWS RDS' },
      { name: 'AWS S3', icon: 'aws', label: 'AWS S3' },
      { name: 'Docker', icon: 'docker', label: 'Docker' },
      { name: 'Nginx', icon: 'nginx', label: 'Nginx' }
    ]
  }
];
