import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'Nama harus diisi'),
  email: z.string().email('Email tidak valid'),
  message: z.string().min(10, 'Pesan harus minimal 10 karakter')
});

export type ContactSchema = z.infer<typeof contactSchema>;
