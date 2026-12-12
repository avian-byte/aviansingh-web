import 'server-only';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import fontkit from '@pdf-lib/fontkit';
import { PDFDocument, PDFName, PDFString, rgb, type PDFFont, type PDFImage, type PDFPage } from 'pdf-lib';
import type { Block } from './content';
import { SITE } from './site';

/**
 * Branded PDFs (US Letter) built at request time by static route handlers, so they are generated once at build:
 * the playbooks and the speaking one-sheet. Archivo for headings, Source Serif for text, a signal rule, the A/S tile.
 */
const hex = (h: string) => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
export const P = { ink: hex('#111110'), paper: hex('#F6F1E7'), night: hex('#0A0A0A'), signal: hex('#C9A35C'), ember: hex('#7A5A24'), stone: hex('#5A554C'), ash: hex('#ABA597'), line: hex('#DED6C6') };
export const W = 612;
export const H = 792;
export const M = 56;

export interface Fonts { black: PDFFont; semi: PDFFont; serif: PDFFont; serifBold: PDFFont; display: PDFFont }

export async function newDoc(meta: { title: string; subject: string }) {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const f = (n: string) => readFile(path.join(process.cwd(), 'src/fonts/og', n));
  const fonts: Fonts = {
    black: await doc.embedFont(await f('archivo-latin-900-normal.woff'), { subset: true }),
    semi: await doc.embedFont(await f('archivo-latin-600-normal.woff'), { subset: true }),
    serif: await doc.embedFont(await f('source-serif-4-latin-400-normal.woff'), { subset: true }),
    serifBold: await doc.embedFont(await f('archivo-latin-800-normal.woff'), { subset: true }),
    display: await doc.embedFont(await f('source-serif-4-latin-600-normal.woff'), { subset: true }),
  };
  const host = SITE.url.replace(/^https?:\/\//, '');
  doc.setTitle(meta.title);
  doc.setAuthor('Avian Singh');
  doc.setSubject(meta.subject);
  doc.setCreator(host);
  doc.setProducer(host);
  doc.setLanguage('en-CA');
  const fixed = new Date('2026-12-12T12:00:00Z');
  doc.setCreationDate(fixed);
  doc.setModificationDate(fixed);
  return { doc, fonts, host };
}

export async function portrait(doc: PDFDocument, kind: 'bw' | 'colour' | 'hero' = 'bw'): Promise<PDFImage> {
  return doc.embedJpg(await readFile(path.join(process.cwd(), `public/people/avian-singh-${kind}.jpg`)));
}

/** Strip inline markup for PDF text: [text](href) becomes "text", **bold** becomes plain. */
export const stripInline = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1');

export function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) <= width || !line) line = next;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function monogram(p: PDFPage, f: Fonts, x: number, y: number, s: number) {
  p.drawRectangle({ x, y, width: s, height: s, color: P.signal });
  const size = s * 0.42;
  const t = 'A/S';
  const w = f.black.widthOfTextAtSize(t, size);
  p.drawText(t, { x: x + (s - w) / 2, y: y + s * 0.33, size, font: f.black, color: P.ink });
}

/** Adds a clickable URI annotation over a rectangle. */
export function link(doc: PDFDocument, p: PDFPage, url: string, x: number, y: number, w: number, h: number) {
  const annot = doc.context.obj({ Type: 'Annot', Subtype: 'Link', Rect: [x, y, x + w, y + h], Border: [0, 0, 0], A: { Type: 'Action', S: 'URI', URI: PDFString.of(url) } });
  const ref = doc.context.register(annot);
  const annots = p.node.lookup(PDFName.of('Annots'));
  if (annots && 'push' in annots) (annots as unknown as { push: (r: unknown) => void }).push(ref);
  else p.node.set(PDFName.of('Annots'), doc.context.obj([ref]));
}

/** A flowing text writer that adds pages as needed, with a running footer. */
export function flow(doc: PDFDocument, f: Fonts, footer: string) {
  let page: PDFPage;
  let y = 0;
  let n = 0;
  const width = W - 2 * M;
  const newPage = () => {
    page = doc.addPage([W, H]);
    n += 1;
    page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: P.paper });
    page.drawRectangle({ x: 0, y: H - 6, width: W, height: 6, color: P.signal });
    page.drawText('AVIAN SINGH', { x: M, y: H - 34, size: 9, font: f.black, color: P.ink });
    page.drawText(footer, { x: M, y: 30, size: 8, font: f.semi, color: P.stone });
    const num = String(n);
    page.drawText(num, { x: W - M - f.semi.widthOfTextAtSize(num, 8), y: 30, size: 8, font: f.semi, color: P.stone });
    y = H - 70;
  };
  newPage();
  const ensure = (h: number) => {
    if (y - h < 60) newPage();
  };
  const text = (s: string, font: PDFFont, size: number, color = P.ink, leading = size * 1.45, indent = 0) => {
    for (const l of wrap(stripInline(s), font, size, width - indent)) {
      ensure(leading);
      page.drawText(l, { x: M + indent, y: y - size, size, font, color });
      y -= leading;
    }
  };
  return {
    get page() {
      return page;
    },
    newPage,
    gap: (h: number) => {
      y -= h;
    },
    heading(s: string, size = 18) {
      ensure(size * 3);
      y -= size * 0.6;
      text(s, f.black, size, P.ink, size * 1.15);
      y -= 4;
    },
    label(s: string) {
      ensure(30);
      text(s.toUpperCase(), f.semi, 8.5, P.ember, 13);
    },
    para(s: string, color = P.ink) {
      text(s, f.serif, 10.5, color, 15.5);
      y -= 6;
    },
    blocks(blocks: Block[]) {
      for (const b of blocks) {
        if (b.type === 'p') this.para(b.text);
        else if (b.type === 'h2') this.heading(b.text, 14);
        else if (b.type === 'h3') {
          ensure(28);
          y -= 4;
          text(b.text, f.serifBold, 11.5, P.ink, 16);
        } else if (b.type === 'quote' || b.type === 'note') {
          ensure(30);
          const top = y;
          text(b.text, b.type === 'note' ? f.semi : f.serif, b.type === 'note' ? 9 : 10.5, b.type === 'note' ? P.stone : P.ink, 14, 14);
          page.drawRectangle({ x: M, y: y + 6, width: 3, height: top - y - 4, color: b.type === 'note' ? P.ink : P.signal });
          y -= 8;
        } else if (b.type === 'rule') {
          ensure(46);
          y -= 6;
          page.drawRectangle({ x: M, y, width, height: 1.5, color: P.ink });
          y -= 8;
          text(`The rule: ${b.text}`, f.black, 13, P.ink, 17);
          page.drawRectangle({ x: M, y: y + 4, width, height: 1.5, color: P.ink });
          y -= 12;
        } else {
          b.items.forEach((it, i) => {
            const bullet = b.type === 'ol' ? `${i + 1}.` : '■';
            const lines = wrap(stripInline(it), f.serif, 10.5, width - 18);
            lines.forEach((l, j) => {
              ensure(15.5);
              if (j === 0) page.drawText(bullet, { x: M, y: y - 10.5, size: b.type === 'ol' ? 10 : 6, font: b.type === 'ol' ? f.black : f.semi, color: b.type === 'ol' ? P.ember : P.signal });
              page.drawText(l, { x: M + 18, y: y - 10.5, size: 10.5, font: f.serif, color: P.ink });
              y -= 15.5;
            });
            y -= 3;
          });
          y -= 4;
        }
      }
    },
    get y() {
      return y;
    },
  };
}
