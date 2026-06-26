import type { ExperienceItem } from '@/types';

export const experiences: ExperienceItem[] = [
  {
    id: 'data-research-assistant',
    year: '2024',
    title: 'Research Assistant AI Lab',
    role: 'AI Researcher',
    description: 'Mengembangkan pipeline data dan model klasifikasi citra untuk riset lingkungan menggunakan deep learning.',
    type: 'organization',
    icon: 'flask'
  },
  {
    id: 'cloud-internship',
    year: '2023',
    title: 'Cloud Infrastructure Intern',
    role: 'Cloud Operator',
    description: 'Merancang arsitektur cloud berbasis AWS dan otomatisasi deployment untuk aplikasi akademik skala menengah.',
    type: 'internship',
    icon: 'cloud'
  },
  {
    id: 'legal-project',
    year: '2023',
    title: 'Product Development - Legal Easier',
    role: 'Technical Lead',
    description: 'Memimpin implementasi MVP platform AI untuk manajemen dokumen hukum dan sistem rekomendasi cerdas.',
    type: 'project',
    icon: 'shield'
  },
];
