import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/70 px-6 py-10 text-slate-400 backdrop-blur-xl md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:justify-between md:items-center">
        <div>
          <p className="text-sm text-slate-300">© 2026 Jamalludin. All rights reserved.</p>
          <p className="mt-2 text-xs text-slate-500">Portofolio personal premium untuk AI engineering dan cloud development.</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-400">
          <Link href="mailto:jamalludin9721@gmail.com" className="transition hover:text-cyan-300">
            Email
          </Link>
          <Link href="https://wa.me/6281275790654" target="_blank" rel="noreferrer" className="transition hover:text-cyan-300">
            WhatsApp
          </Link>
          <Link href="https://github.com/Jamalludin15?tab=repositories" target="_blank" rel="noreferrer" className="transition hover:text-cyan-300">
            GitHub
          </Link>
        </div>
      </div>
    </footer>
  );
}
