import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/layout/theme-provider';
import { ParticleBackground } from '@/components/animations/particle-background';

export const metadata: Metadata = {
  title: 'Jamalludin | AI Engineer & Full Stack Developer',
  description: 'Portfolio of Jamalludin, AI Engineer and Full Stack Developer with cloud and machine learning expertise.',
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    title: 'Jamalludin Portfolio',
    description: 'Premium AI Engineer portfolio built with Next.js, Tailwind CSS, Framer Motion, and next-themes.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <ParticleBackground />
          <div className="relative z-10">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
