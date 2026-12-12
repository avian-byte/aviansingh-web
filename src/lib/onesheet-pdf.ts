import 'server-only';
import { BIOS, FORMATS, TOPICS } from './bios';
import { H, M, monogram, newDoc, P, portrait, W, wrap } from './pdf';
import { PROOF, TRICITY_FOOTNOTE } from './proof';
import { SITE } from './site';

/** The speaking one-sheet: one page, portrait, bio, proof, topics, formats and how to book. */
export async function buildOneSheet(): Promise<Uint8Array> {
  const { doc, fonts: f, host } = await newDoc({ title: 'Avian Singh: speaking one-sheet', subject: 'Speaker topics, formats and bio' });
  const p = doc.addPage([W, H]);
  p.drawRectangle({ x: 0, y: 0, width: W, height: H, color: P.paper });
  p.drawRectangle({ x: 0, y: H - 230, width: W, height: 230, color: P.night });
  const img = await portrait(doc, 'colour');
  p.drawImage(img, { x: W - 184, y: H - 230, width: 184, height: 230 });
  monogram(p, f, M, H - 76, 32);
  p.drawText('SPEAKER ONE-SHEET', { x: M + 44, y: H - 64, size: 9, font: f.semi, color: P.signal });
  p.drawText('AVIAN SINGH', { x: M, y: H - 128, size: 40, font: f.black, color: P.paper });
  p.drawText('Build the team. Close the deal. Show the work.', { x: M, y: H - 156, size: 13, font: f.semi, color: P.signal });
  let y = H - 180;
  for (const l of wrap(BIOS.oneLine, f.serif, 9.5, W - 2 * M - 200)) {
    p.drawText(l, { x: M, y, size: 9.5, font: f.serif, color: P.ash });
    y -= 13;
  }
  y = H - 260;
  const colW = (W - 2 * M - 20) / 2;
  const para = (s: string, x: number, size: number, width: number, font = f.serif, color = P.ink, lead = size * 1.4) => {
    for (const l of wrap(s, font, size, width)) {
      p.drawText(l, { x, y, size, font, color });
      y -= lead;
    }
  };
  p.drawText('BIO', { x: M, y, size: 8.5, font: f.semi, color: P.ember });
  y -= 14;
  para(BIOS.short, M, 9.5, W - 2 * M);
  y -= 8;
  p.drawText('THE RECORD', { x: M, y, size: 8.5, font: f.semi, color: P.ember });
  y -= 16;
  const proofW = (W - 2 * M) / PROOF.length;
  const top = y;
  PROOF.forEach((pr, i) => {
    y = top;
    const x = M + i * proofW;
    p.drawText(pr.value + ('footnote' in pr ? '*' : ''), { x, y: y - 14, size: 16, font: f.black, color: P.ink });
    y -= 28;
    para(pr.label, x, 7, proofW - 8, f.semi, P.stone, 9);
  });
  y = top - 86;
  p.drawText('TOPICS', { x: M, y, size: 8.5, font: f.semi, color: P.ember });
  y -= 14;
  const tTop = y;
  TOPICS.forEach((t, i) => {
    const col = i % 2;
    if (col === 0 && i > 0) y = Math.min(y, tTop) ;
    const x = M + col * (colW + 20);
    const startY = i < 2 ? tTop : i < 4 ? tTop - 74 : tTop - 148;
    y = startY;
    p.drawText(t.title, { x, y: y - 10, size: 10, font: f.black, color: P.ink });
    y -= 24;
    para(t.text, x, 8, colW, f.serif, P.ink, 10.5);
  });
  y = tTop - 230;
  p.drawText('FORMATS', { x: M, y, size: 8.5, font: f.semi, color: P.ember });
  y -= 14;
  para(FORMATS.filter((x) => x !== 'Other').join(' · '), M, 9, W - 2 * M, f.semi);
  y -= 6;
  p.drawRectangle({ x: 0, y: 0, width: W, height: 74, color: P.signal });
  p.drawText('BOOK AVIAN', { x: M, y: 44, size: 14, font: f.black, color: P.ink });
  p.drawText(`${host}/speaking  ·  ${SITE.linkedin.replace('https://www.', '')}`, { x: M, y: 26, size: 9.5, font: f.semi, color: P.ink });
  const fn = `* ${TRICITY_FOOTNOTE}`;
  let fy = 92;
  for (const l of wrap(fn, f.semi, 6.5, W - 2 * M)) {
    p.drawText(l, { x: M, y: fy, size: 6.5, font: f.semi, color: P.stone });
    fy -= 8.5;
  }
  return doc.save();
}
