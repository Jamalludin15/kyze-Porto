"use client";
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Cloud, Code2, Layers } from 'lucide-react';

const highlights = [
  { icon: ShieldCheck, title: 'AI & ML', description: 'Mengembangkan model intelligent dan sistem prediksi dengan TensorFlow dan PyTorch.' },
  { icon: Cloud, title: 'Cloud Infrastructure', description: 'Mendesain aplikasi scalable di AWS dengan deployment otomatisasi.' },
  { icon: Code2, title: 'Backend Engineering', description: 'Membangun API handal dengan Node.js, FastAPI, dan arsitektur microservices.' },
  { icon: Layers, title: 'Full Stack', description: 'Menyatukan data-driven UI dengan backend cerdas untuk pengalaman pengguna modern.' }
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-12 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Tentang Saya</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-100 sm:text-4xl">Profesional AI dan Cloud Engineer.</h2>
          </div>
          <Badge text="Premium Design" />
        </div>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <Card className="space-y-6">
              <p className="text-base leading-8 text-slate-300">
                Saya adalah AI Engineer dan Full Stack Developer yang menggabungkan kecerdasan buatan, cloud computing, dan engineering terbaik untuk membangun aplikasi yang efisien dan andal. Fokus saya adalah menciptakan solusi cerdas dengan UX modern, arsitektur scalable, dan data-driven decision-making.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {highlights.map((item) => (
                  <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <item.icon className="h-6 w-6 text-cyan-300" />
                    <h3 className="mt-4 text-lg font-semibold text-slate-100">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}>
            <Card className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-5xl font-semibold text-slate-100">24</p>
                  <p className="mt-3 text-sm uppercase tracking-[0.28em] text-slate-400">Proyek</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-5xl font-semibold text-slate-100">3+</p>
                  <p className="mt-3 text-sm uppercase tracking-[0.28em] text-slate-400">Tahun Pengalaman</p>
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Core Expertise</p>
                <div className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
                  <span>Machine Learning</span>
                  <span>Cloud Native</span>
                  <span>API & Microservices</span>
                  <span>Data Engineering</span>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
