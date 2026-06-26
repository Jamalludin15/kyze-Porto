"use client";
import { motion } from 'framer-motion';
import { Briefcase, Cloud, ShieldCheck, Users } from 'lucide-react';
import { experiences } from '@/data/experiences';

const iconMap: Record<string, typeof Briefcase> = {
  organization: Users,
  internship: Cloud,
  project: ShieldCheck
};

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Timeline</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-100 sm:text-4xl">Perjalanan pengalaman dan riset.</h2>
        </div>
        <div className="relative border-l border-white/10 pl-8">
          {experiences.map((item, index) => {
            const Icon = iconMap[item.type] ?? Briefcase;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                className="mb-14 ml-6"
              >
                <div className="absolute -left-4 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-300 ring-2 ring-white/10">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="glass-card rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-soft">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-100">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-400">{item.role}</p>
                    </div>
                    <span className="rounded-full bg-slate-900/70 px-3 py-2 text-xs uppercase tracking-[0.25em] text-cyan-300">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-slate-300">{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
