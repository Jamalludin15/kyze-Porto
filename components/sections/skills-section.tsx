'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Cloud, Cpu, Sparkles } from 'lucide-react';
import { skills } from '@/data/skills';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const iconMap: Record<string, typeof Code> = {
  Python: Code,
  JavaScript: Code,
  PHP: Code,
  Java: Code,
  TensorFlow: Sparkles,
  PyTorch: Sparkles,
  'Scikit-Learn': Sparkles,
  OpenCV: Sparkles,
  Pandas: Sparkles,
  'Node.js': Cpu,
  'Express.js': Cpu,
  FastAPI: Cpu,
  PostgreSQL: Database,
  MySQL: Database,
  MongoDB: Database,
  'AWS EC2': Cloud,
  'AWS RDS': Cloud,
  'AWS S3': Cloud,
  Docker: Cloud,
  Nginx: Cloud
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('programming');

  const activeSkillCategory = useMemo(
    () => skills.find((item) => item.id === activeCategory) ?? skills[0],
    [activeCategory]
  );

  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Keahlian</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-100 sm:text-4xl">Skill set yang siap produksi.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {skills.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  category.id === activeCategory
                    ? 'border-cyan-300 bg-cyan-300/10 text-cyan-200'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-cyan-300 hover:text-cyan-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <Card>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Kategori aktif</p>
                  <h3 className="mt-3 text-2xl text-slate-100">{activeSkillCategory.name}</h3>
                </div>
                <Badge text={`${activeSkillCategory.items.length} items`} />
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {activeSkillCategory.items.map((skill) => {
                  const Icon = iconMap[skill.name] ?? Code;
                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="glass-card flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 shadow-soft"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300 shadow-[0_0_20px_rgba(8,145,178,0.12)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-100">{skill.label}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </Card>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
            <Card className="space-y-6">
              {skills.map((category) => (
                <div key={category.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <h4 className="text-lg font-semibold text-slate-100">{category.name}</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span key={skill.name} className="rounded-full bg-white/5 px-4 py-2 text-sm text-slate-300">
                        {skill.label}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
