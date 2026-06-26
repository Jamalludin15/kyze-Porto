"use client";
import Image from 'next/image';
import { motion } from 'framer-motion';
import { AnimatedText } from '@/components/animations/animated-text';
import { NeuralNetworkOverlay } from '@/components/animations/neural-network';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Download, Mail } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden py-20">
      <NeuralNetworkOverlay />
      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft md:p-10"
          >
            <div className="absolute inset-0 bg-hero-gradient opacity-70" />
            <div className="relative flex min-h-[420px] items-center justify-center">
              <div className="absolute -left-20 top-8 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
              <div className="absolute -right-24 bottom-16 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
              <Image src="/images/profile.jpg" alt="Foto Profil Jamalludin" width={420} height={420} className="relative z-10 h-[360px] w-[360px] rounded-[2rem] object-cover" priority />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft backdrop-blur-xl">
              <span className="text-xs uppercase tracking-[0.35em] text-cyan-300/90">AI Engineer & Full Stack Developer</span>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-100 sm:text-5xl">
                <AnimatedText text="Jamalludin" />
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Mahasiswa Teknik Informatika dengan fokus pada AI engineering, machine learning, dan cloud infrastructure. Saya membangun solusi web cerdas dan scalable untuk bisnis dan riset di era AI.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <p className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-300">AI engineering dan machine learning</p>
                <p className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-300">Full stack development dengan fokus pada performa</p>
                <p className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-300">Cloud computing dan infrastruktur terotomasi</p>
                <p className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-300">Solusi AI yang intuitif dan efisien</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button as="a" href="/1000280550.pdf" variant="primary" className="min-w-[190px]" download>
                <Download className="mr-2 h-4 w-4" /> Download CV
              </Button>
              <Button as="a" href="https://github.com/Jamalludin15?tab=repositories" variant="secondary" className="min-w-[190px]" target="_blank" rel="noreferrer">
                <Github className="mr-2 h-4 w-4" /> GitHub
              </Button>
              <Button as="a" href="https://www.linkedin.com/in/jamal-ludin-28834b306?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" variant="secondary" className="min-w-[190px]" target="_blank" rel="noreferrer">
                <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
              </Button>
              <Button as="a" href="#contact" variant="ghost" className="min-w-[190px] border border-cyan-300/20 text-cyan-300">
                <Mail className="mr-2 h-4 w-4" /> Hubungi Saya
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
