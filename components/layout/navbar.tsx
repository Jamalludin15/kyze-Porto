import Link from 'next/link';
import { Github, Linkedin, Mail, Sparkles } from 'lucide-react';

const navLinks = [
  { href: '#about', label: 'Tentang' },
  { href: '#skills', label: 'Keahlian' },
  { href: '#projects', label: 'Proyek' },
  { href: '#contact', label: 'Kontak' }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 md:px-8">
        <Link href="#hero" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-slate-200">
          <Sparkles className="h-5 w-5 text-cyan-300" />
          JAMALLUDIN
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-slate-300 transition hover:text-cyan-300">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="https://github.com/jamalludin" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300">
            <Github className="h-4 w-4" />
          </Link>
          <Link href="https://www.linkedin.com/in/jamalludin-28834b306" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-100 transition hover:border-blue-500 hover:text-blue-500">
            <Linkedin className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
