'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Send, Phone, Sparkles } from 'lucide-react';
import { contactSchema, type ContactSchema } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export function ContactSection() {
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const { register, handleSubmit, reset } = useForm<ContactSchema>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', message: '' }
  });

  function onSubmit(values: ContactSchema) {
    try {
      const subject = `Pesan dari ${values.name}`;
      const body = `Nama: ${values.name}\nEmail: ${values.email}\n\n${values.message}`;
      const mailtoUrl = `mailto:jamalludin9721@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const opened = window.open(mailtoUrl, '_blank');
      if (opened === null) {
        window.location.href = mailtoUrl;
      }
      setStatus({ type: 'success', message: 'Aplikasi email Anda akan terbuka. Silakan tekan Kirim di aplikasi email Anda.' });
      reset();
    } catch {
      setStatus({ type: 'error', message: 'Terjadi kesalahan saat membuka aplikasi email.' });
    }
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Kontak</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-100 sm:text-4xl">Ayo bicara tentang proyek berikutnya.</h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-card rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft">
            <p className="text-sm text-slate-300">Tersedia untuk kolaborasi dan konsultasi AI, cloud, atau pengembangan web end-to-end.</p>
            <div className="mt-10 space-y-5">
              <a href="mailto:jamalludin9721@gmail.com" className="flex items-start gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-5 hover:border-cyan-400/30 hover:bg-slate-950/90 transition-colors">
                <div className="rounded-3xl bg-cyan-500/10 p-3 text-cyan-300"><Mail className="h-5 w-5" /></div>
                <div>
                  <p className="text-sm font-semibold text-slate-100">Email</p>
                  <p className="text-sm text-slate-400">jamalludin9721@gmail.com</p>
                </div>
              </a>
              <a href="https://wa.me/6281275790654" target="_blank" rel="noreferrer" className="flex items-start gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-5 hover:border-blue-400/30 hover:bg-slate-950/90 transition-colors">
                <div className="rounded-3xl bg-blue-500/10 p-3 text-blue-300"><Phone className="h-5 w-5" /></div>
                <div>
                  <p className="text-sm font-semibold text-slate-100">WhatsApp</p>
                  <p className="text-sm text-slate-400">081275790654</p>
                </div>
              </a>
              <div className="flex items-start gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                <div className="rounded-3xl bg-fuchsia-500/10 p-3 text-fuchsia-300"><Sparkles className="h-5 w-5" /></div>
                <div>
                  <p className="text-sm font-semibold text-slate-100">LinkedIn</p>
                    <p className="text-sm">
                      <a href="https://www.linkedin.com/in/jamal-ludin-28834b306?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer" className="text-slate-400 hover:underline">linkedin.com/in/jamal-ludin-28834b306</a>
                    </p>
                </div>
              </div>
                <div className="flex items-start gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                  <div className="rounded-3xl bg-black/10 p-3 text-slate-300"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.744.083-.729.083-.729 1.205.085 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.605-2.665-.305-5.467-1.332-5.467-5.93 0-1.31.468-2.38 1.236-3.22-.123-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.288-1.23 3.288-1.23.656 1.653.243 2.873.12 3.176.77.84 1.236 1.91 1.236 3.22 0 4.61-2.807 5.62-5.48 5.92.43.372.81 1.102.81 2.222 0 1.606-.015 2.896-.015 3.286 0 .32.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></div>
                  <div>
                    <p className="text-sm font-semibold text-slate-100">GitHub</p>
                    <p className="text-sm"><a href="https://github.com/Jamalludin15?tab=repositories" target="_blank" rel="noreferrer" className="text-slate-400 hover:underline">github.com/Jamalludin15</a></p>
                  </div>
                </div>
            </div>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
            {status ? (
              <div className={`rounded-3xl border px-4 py-3 text-sm ${status.type === 'success' ? 'border-emerald-400/20 bg-emerald-500/10 text-emerald-200' : 'border-rose-400/20 bg-rose-500/10 text-rose-200'}`}>
                {status.message}
              </div>
            ) : null}
            <div>
              <Label htmlFor="name">Nama lengkap</Label>
              <Input id="name" placeholder="Nama Anda" {...register('name')} />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="name@example.com" {...register('email')} />
            </div>
            <div>
              <Label htmlFor="message">Pesan / pertanyaan</Label>
              <Textarea id="message" placeholder="Tulis pesan Anda di sini" {...register('message')} />
            </div>
            <Button type="submit" variant="primary" className="w-full justify-center">
              <Send className="mr-2 h-4 w-4" /> Kirim Pesan
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
