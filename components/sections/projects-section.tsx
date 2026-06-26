"use client";
import Image from 'next/image';
import { motion } from 'framer-motion';
import { projects } from '@/data/projects';
import { Badge } from '@/components/ui/badge';

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Proyek Unggulan</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-100 sm:text-4xl">Solusi AI dan Cloud yang berdampak.</h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              className="glass-card overflow-hidden rounded-[2rem] border border-white/10"
            >
              <div className="relative h-64 bg-slate-900/70">
                <Image src={project.image} alt={project.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
              </div>
              <div className="space-y-5 p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-semibold text-slate-100">{project.title}</h3>
                  <Badge text={project.tech[0]} />
                </div>
                <p className="text-sm leading-7 text-slate-300">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((technology) => (
                    <span key={technology} className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-400">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
