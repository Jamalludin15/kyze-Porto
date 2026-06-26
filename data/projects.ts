import type { ProjectItem } from '@/types';

export const projects: ProjectItem[] = [
  {
    id: 'mangrove-classification',
    title: 'Klasifikasi Mangrove dengan EfficientNet',
    description: 'Sistem AI untuk klasifikasi spesies mangrove menggunakan EfficientNet dan pemrosesan citra digital. Mencapai akurasi 94%+ dalam identifikasi spesies.',
    tech: ['Python', 'TensorFlow', 'EfficientNet', 'OpenCV', 'Flask'],
    githubUrl: 'https://github.com/jamalludin/mangrove-classification',
    demoUrl: 'https://example.com/mangrove-classification',
    image: '/images/projects/WhatsApp Image 2026-06-26 at 22.36.43.jpeg'
  },
  {
    id: 'ai-accounting',
    title: 'Otomasi Akuntansi berbasis AI',
    description: 'Sistem otomasi transaksi keuangan dengan pelaporan akuntansi cerdas dan analisis laporan keuangan otomatis untuk bisnis modern.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Machine Learning'],
    githubUrl: 'https://github.com/jamalludin/ai-accounting',
    demoUrl: 'https://example.com/ai-accounting',
    image: '/images/projects/Screenshot 2026-06-26 224822.png'
  },
  {
    id: 'legal-easier',
    title: 'Legal Easier',
    description: 'Platform bantuan hukum berbasis AI dengan sistem manajemen dokumen terintegrasi untuk mempermudah akses layanan hukum.',
    tech: ['Next.js', 'Node.js', 'MongoDB', 'OpenAI API', 'AWS S3'],
    githubUrl: 'https://github.com/jamalludin/legal-easier',
    demoUrl: 'https://example.com/legal-easier',
    image: '/images/projects/Screenshot 2026-06-26 230600.png'
  },
  {
    id: 'academic-cloud',
    title: 'Sistem Informasi Akademik Cloud',
    description: 'Sistem manajemen akademik berbasis cloud menggunakan AWS, PostgreSQL, dan Docker dengan arsitektur microservice.',
    tech: ['AWS EC2', 'AWS RDS', 'Docker', 'PostgreSQL', 'Nginx', 'Node.js'],
    githubUrl: 'https://github.com/jamalludin/academic-cloud',
    demoUrl: 'https://example.com/academic-cloud',
    image: '/images/projects/Screenshot 2026-06-20 072122.png'
  }
];
