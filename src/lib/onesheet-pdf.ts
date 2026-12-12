import 'server-only';
import { BIOS, FORMATS, TOPICS } from './bios';
import { H, M, newDoc, P, portrait, W, wrap } from './pdf';
import { CREDENTIAL_NOTE, PROOF } from './proof';
import { SITE } from './site';

/**
 * The speaking one-sheet: one US Letter page. Black header with the office portrait, short bio, the record (3 × 2),
 * six topics, formats and how to book. Brand v2 (Noir & Brass). Throws if the layout would overflow the page.
 */
export async function buildOneSheet(): Promise<Uint8Array> {
  const { doc, fonts: f, host } = await newDoc({ title: 'Avian Singh: speaking one-sheet', subject: 'Speaker topics, formats and bio' });
  const p = doc.addPage([W, H]);
  p.drawRectangle({ x: 0, y: 0, width: W, height: H, color: P.paper });
  const band = 236;
  p.drawRectangle({ x: 0, y: H - band, width: W, height: band, color: P.night });
  const img = await portrait(doc, 'hero');
  const pw = Math.round(band * 0.8);
  p.drawImage(img, { x: W - pw, y: H - band, width: pw, height: band });
  p.drawRectangle({ x: 0, y: H - band - 2, width: W, height: 2, color: P.signal });
  // Monogram: brass hairline square, A/S in paper with a brass slash.
  p.drawRectangle({ x: M, y: H - 80, width: 30, height: 30, borderColor: P.signal, borderWidth: 0.8 });
  const mw = f.black.widthOfTextAtSize('A/S', 11);
  p.drawText('A', { x: M + 15 - mw / 2, y: H - 69, size: 11, font: f.black, color: P.paper });
  p.drawText('/', { x: M + 15 - mw / 2 + f.black.widthOfTextAtSize('A', 11), y: H - 69, size: 11, font: f.black, color: P.signal });
  p.drawText('S', { x: M + 15 - mw / 2 + f.black.widthOfTextAtSize('A/', 11), y: H - 69, size: 11, font: f.black, color: P.paper });
  p.drawText('SPEAKER ONE-SHEET', { x: M + 42, y: H - 69, size: 8, font: f.semi, color: P.signal });
  p.drawText('Avian Singh', { x: M, y: H - 132, size: 44, font: f.display, color: P.paper });
  p.drawText('Build the team. Close the deal. Show the work.', { x: M, y: H - 158, size: 12.5, font: f.display, color: P.signal });
  let y = H - 182;
  for (const l of wrap(BIOS.oneLine, f.serif, 9.5, W - 2 * M - pw - 10)) {
    p.drawText(l, { x: M, y, size: 9.5, font: f.serif, color: P.ash });
    y -= 13;
  }

  const para = (s: string, x: number, size: number, width: number, font = f.serif, color = P.ink, lead = size * 1.4) => {
    for (const l of wrap(s, font, size, width)) {
      p.drawText(l, { x, y, size, font, color });
      y -= lead;
    }
  };
  const label = (t: string) => {
    p.drawText(t, { x: M, y, size: 8, font: f.semi, color: P.ember });
    y -= 14;
  };

  y = H - band - 26;
  label('BIO');
  para(BIOS.short, M, 9, W - 2 * M, f.serif, P.ink, 12.4);
  y -= 8;
  label('THE RECORD');
  const cols = 3;
  const proofW = (W - 2 * M) / cols;
  const rowH = 50;
  const top = y;
  PROOF.forEach((pr, i) => {
    const x = M + (i % cols) * proofW;
    y = top - Math.floor(i / cols) * rowH;
    p.drawText(pr.value.replace('→', 'to') + ('footnote' in pr ? '*' : ''), { x, y: y - 14, size: 17, font: f.display, color: P.ink });
    y -= 26;
    para(pr.label, x, 7, proofW - 12, f.semi, P.stone, 8.6);
  });
  y = top - Math.ceil(PROOF.length / cols) * rowH - 4;
  label('TOPICS');
  const colW = (W - 2 * M - 20) / 2;
  const tTop = y;
  const tRow = 56;
  TOPICS.forEach((t, i) => {
    const x = M + (i % 2) * (colW + 20);
    y = tTop - Math.floor(i / 2) * tRow;
    p.drawText(t.title, { x, y: y - 9, size: 10, font: f.display, color: P.ink });
    y -= 22;
    para(t.text, x, 7.5, colW, f.serif, P.ink, 9.6);
  });
  y = tTop - Math.ceil(TOPICS.length / 2) * tRow - 2;
  label('FORMATS');
  para(FORMATS.filter((x) => x !== 'Other').join(' · '), M, 8.5, W - 2 * M, f.semi);

  const footerTop = 70;
  const fnLines = wrap(`* ${CREDENTIAL_NOTE}`, f.semi, 6.5, W - 2 * M);
  const fnTop = footerTop + 10 + fnLines.length * 8.5;
  if (y < fnTop + 4) throw new Error(`one-sheet overflows: content ends at ${y.toFixed(0)}, footer starts at ${fnTop.toFixed(0)}`);
  let fy = fnTop - 6;
  for (const l of fnLines) {
    p.drawText(l, { x: M, y: fy, size: 6.5, font: f.semi, color: P.stone });
    fy -= 8.5;
  }
  p.drawRectangle({ x: 0, y: 0, width: W, height: footerTop, color: P.night });
  p.drawRectangle({ x: 0, y: footerTop, width: W, height: 1.5, color: P.signal });
  p.drawText('BOOK AVIAN', { x: M, y: 40, size: 12, font: f.semi, color: P.signal });
  p.drawText(`${host}/speaking  ·  ${SITE.linkedin.replace('https://www.', '')}`, { x: M, y: 22, size: 9.5, font: f.semi, color: P.paper });
  return doc.save();
}
