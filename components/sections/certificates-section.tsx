'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { certificates } from '@/data/certificates';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';

export function CertificatesSection() {
  const filteredCertificates = useMemo(() => certificates, []);

  return (
    <section id="certificates" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Sertifikat</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-100 sm:text-4xl">Galeri sertifikat profesional.</h2>
          </div>
        </div>
        <div className="grid place-items-center">
          {filteredCertificates.map((certificate, index) => (
            <motion.div key={certificate.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.06 }} className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft transition hover:-translate-y-1 hover:bg-slate-900/90 sm:max-w-3xl">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5">
                <img src={certificate.image} alt={certificate.title} className="h-72 w-full object-cover transition duration-300 group-hover:scale-105" />
              </div>
              <div className="mt-5 space-y-5">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-100">{certificate.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">
                      {certificate.issuer} · {certificate.year}
                    </p>
                  </div>
                  <Badge text={certificate.category} />
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-sm leading-7 text-slate-400">
                  {certificate.description}
                </div>
                <div className="flex items-center gap-3">
                  <Dialog
                    trigger={
                      <Button as="button" variant="secondary" className="w-full text-center">
                        Lihat Detail
                      </Button>
                    }
                    title={certificate.title}
                    description={certificate.description}
                    image={certificate.image}
                  >
                    <div className="space-y-4 text-sm leading-7 text-slate-300">
                      <div>
                        <p className="font-semibold text-slate-100">Nama Karya</p>
                        <p>{certificate.workName}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-100">Jenis</p>
                        <p>{certificate.issuer}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-100">Kategori</p>
                        <p>{certificate.category}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-100">Deskripsi</p>
                        <p>{certificate.description}</p>
                      </div>
                    </div>
                  </Dialog>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
