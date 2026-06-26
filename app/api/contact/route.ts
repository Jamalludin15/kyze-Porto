import { NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, 'Nama harus diisi'),
  email: z.string().email('Email tidak valid'),
  message: z.string().min(10, 'Pesan harus minimal 10 karakter')
});

export async function POST(request: Request) {
  const body = await request.json();

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validasi gagal', issues: parsed.error.format() },
      { status: 400 }
    );
  }

  return NextResponse.json({ success: true, message: 'Pesan berhasil dikirim. Terima kasih!' });
}
