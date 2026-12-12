import 'server-only';
import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

/**
 * Open Graph, Twitter and framework images, generated with next/og at build: the brand OG template
 * (brand/og/og-template-1200x630.png) with the page's label and title, and the portrait on the right.
 */
export const OG_SIZE = { width: 1200, height: 630 } as const;
// Brand v2, Noir & Brass (docs/BRAND.md). SIGNAL is Brass.
const NIGHT = '#0A0A0A';
const PAPER = '#F6F1E7';
const SIGNAL = '#C9A35C';
const ASH = '#ABA597';

let fontMemo: Promise<{ black: Buffer; semi: Buffer; serif: Buffer; display: Buffer; italic: Buffer; portrait: string }> | null = null;
export function ogAssets() {
  fontMemo ??= (async () => {
    const f = (n: string) => readFile(path.join(process.cwd(), 'src/fonts/og', n));
    // The office portrait (4:5 hero crop) is the face of every card. Never the family photo (COMPLIANCE P-22).
    const [black, semi, serif, display, italic, img] = await Promise.all([f('archivo-latin-900-normal.woff'), f('archivo-latin-600-normal.woff'), f('source-serif-4-latin-400-normal.woff'), f('source-serif-4-latin-600-normal.woff'), f('source-serif-4-latin-400-italic.woff'), readFile(path.join(process.cwd(), 'public/people/avian-singh-hero.jpg'))]);
    return { black, semi, serif, display, italic, portrait: `data:image/jpeg;base64,${img.toString('base64')}` };
  })();
  return fontMemo;
}

const fonts = (a: Awaited<ReturnType<typeof ogAssets>>) => [
  { name: 'Archivo', data: a.black, weight: 900 as const, style: 'normal' as const },
  { name: 'Archivo', data: a.semi, weight: 600 as const, style: 'normal' as const },
  { name: 'Serif', data: a.serif, weight: 400 as const, style: 'normal' as const },
  { name: 'Serif', data: a.display, weight: 600 as const, style: 'normal' as const },
  { name: 'Serif', data: a.italic, weight: 400 as const, style: 'italic' as const },
];

export const ogTitleSize = (t: string) => (t.length > 70 ? 50 : t.length > 45 ? 58 : 68);

export async function ogImage(card: { label: string; title: string; footer?: string }) {
  const a = await ogAssets();
  const title = card.title.length > 110 ? `${card.title.slice(0, 107).trimEnd()}…` : card.title;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: NIGHT, color: PAPER, fontFamily: 'Archivo' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 760, padding: '56px 64px' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', width: 60, height: 60, border: `1px solid ${SIGNAL}`, color: PAPER, alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 22 }}>A<span style={{ color: SIGNAL }}>/</span>S</div>
            <div style={{ marginLeft: 20, fontWeight: 600, fontSize: 22, letterSpacing: '0.28em' }}>AVIAN SINGH</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '0.24em', textTransform: 'uppercase', color: SIGNAL, marginBottom: 22 }}>{card.label}</div>
            <div style={{ fontFamily: 'Serif', fontWeight: 600, fontSize: ogTitleSize(title), lineHeight: 1.04, letterSpacing: '-0.025em' }}>{title}</div>
          </div>
          <div style={{ fontFamily: 'Serif', fontStyle: 'italic', fontSize: 24, color: ASH }}>{card.footer ?? 'Build the team. Close the deal. Show the work.'}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', width: 440 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.portrait} width={440} height={550} alt="" style={{ objectFit: 'cover', objectPosition: 'top' }} />
          <div style={{ display: 'flex', height: 80, background: NIGHT, borderTop: `2px solid ${SIGNAL}`, color: PAPER, alignItems: 'center', paddingLeft: 30, fontSize: 20, fontWeight: 600, letterSpacing: '0.28em' }}>AVIANSINGH.COM</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: fonts(a) },
  );
}

/** A framework as a 1080 × 1350 shareable card (LinkedIn and Instagram portrait). */
export async function frameworkImage(o: { title: string; steps: { title: string; text: string }[]; source: string }) {
  const a = await ogAssets();
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: NIGHT, color: PAPER, fontFamily: 'Archivo', padding: '72px 72px 56px', borderTop: `6px solid ${SIGNAL}` }}>
        <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: SIGNAL }}>The framework</div>
        <div style={{ fontFamily: 'Serif', fontSize: o.title.length > 34 ? 64 : 76, fontWeight: 600, lineHeight: 1.02, letterSpacing: '-0.025em', marginTop: 18 }}>{o.title}</div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 40, flexGrow: 1 }}>
          {o.steps.map((s, i) => (
            <div key={s.title} style={{ display: 'flex', borderTop: '2px solid #2a2a28', padding: o.steps.length > 5 ? '18px 0' : '24px 0' }}>
              <div style={{ width: 90, fontFamily: 'Serif', fontSize: 44, fontWeight: 600, color: SIGNAL }}>{String(i + 1).padStart(2, '0')}</div>
              <div style={{ display: 'flex', flexDirection: 'column', width: 840 }}>
                <div style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.1 }}>{s.title}</div>
                <div style={{ fontSize: 27, fontFamily: 'Serif', color: ASH, marginTop: 8, lineHeight: 1.35 }}>{s.text}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `2px solid ${PAPER}`, paddingTop: 24 }}>
          <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: '0.28em' }}>AVIAN SINGH</div>
          <div style={{ fontSize: 24, fontWeight: 600, color: ASH }}>{o.source}</div>
        </div>
      </div>
    ),
    { width: 1080, height: 1350, fonts: fonts(a) },
  );
}
