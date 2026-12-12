import { buildOneSheet } from '@/lib/onesheet-pdf';

export const dynamic = 'force-static';
export async function GET() {
  const pdf = await buildOneSheet();
  return new Response(Buffer.from(pdf), { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': 'inline; filename="avian-singh-speaker-one-sheet.pdf"' } });
}
