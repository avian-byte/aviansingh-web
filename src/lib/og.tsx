import 'server-only';
import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

/**
 * Open Graph, Twitter and framework images, generated with next/og at build: the brand OG template
 * (brand/og/og-template-1200x630.png) with the page's label and title, and the portrait on the right.
 */
export const OG_SIZE = { width: 1200, height: 630 } as const;
const NIGHT = '#0C0C0B';
const PAPER = '#FAF8F4';
const SIGNAL = '#FF5A1F';
const INK = '#121211';
const ASH = '#A8A399';

let fontMemo: Promise<{ black: Buffer; semi: Buffer; serif: Buffer; portrait: string }> | null = null;
export function ogAssets() {
  fontMemo ??= (async () => {
    const f = (n: string) => readFile(path.join(process.cwd(), 'src/fonts/og', n));
    const [black, semi, serif, img] = await Promise.all([f('archivo-latin-900-normal.woff'), f('archivo-latin-600-normal.woff'), f('source-serif-4-latin-400-normal.woff'), readFile(path.join(process.cwd(), 'public/people/avian-singh-colour.jpg'))]);
    return { black, semi, serif, portrait: `data:image/jpeg;base64,${img.toString('base64')}` };
  })();
  return fontMemo;
}

const fonts = (a: Awaited<ReturnType<typeof ogAssets>>) => [
  { name: 'Archivo', data: a.black, weight: 900 as const, style: 'normal' as const },
  { name: 'Archivo', data: a.semi, weight: 600 as const, style: 'normal' as const },
  { name: 'Serif', data: a.serif, weight: 400 as const, style: 'normal' as const },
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
            <div style={{ display: 'flex', width: 64, height: 64, background: SIGNAL, color: INK, alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 26 }}>A/S</div>
            <div style={{ marginLeft: 18, fontWeight: 900, fontSize: 28, letterSpacing: '-0.01em' }}>AVIAN SINGH</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: SIGNAL, marginBottom: 20 }}>{card.label}</div>
            <div style={{ fontWeight: 900, fontSize: ogTitleSize(title), lineHeight: 1.02, letterSpacing: '-0.03em' }}>{title}</div>
          </div>
          <div style={{ fontSize: 22, fontWeight: 600, color: ASH }}>{card.footer ?? 'Build the team. Close the deal. Show the work.'}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', width: 440 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.portrait} width={440} height={550} alt="" style={{ objectFit: 'cover', objectPosition: 'top' }} />
          <div style={{ display: 'flex', height: 80, background: SIGNAL, color: INK, alignItems: 'center', paddingLeft: 30, fontSize: 26, fontWeight: 900 }}>AVIANSINGH.COM</div>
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
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: NIGHT, color: PAPER, fontFamily: 'Archivo', padding: '72px 72px 56px', borderTop: `16px solid ${SIGNAL}` }}>
        <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: SIGNAL }}>The framework</div>
        <div style={{ fontSize: o.title.length > 34 ? 64 : 76, fontWeight: 900, lineHeight: 1.0, letterSpacing: '-0.03em', marginTop: 18 }}>{o.title}</div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 40, flexGrow: 1 }}>
          {o.steps.map((s, i) => (
            <div key={s.title} style={{ display: 'flex', borderTop: '2px solid #2a2a28', padding: o.steps.length > 5 ? '18px 0' : '24px 0' }}>
              <div style={{ width: 90, fontSize: 44, fontWeight: 900, color: SIGNAL }}>{String(i + 1).padStart(2, '0')}</div>
              <div style={{ display: 'flex', flexDirection: 'column', width: 840 }}>
                <div style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.1 }}>{s.title}</div>
                <div style={{ fontSize: 27, fontFamily: 'Serif', color: ASH, marginTop: 8, lineHeight: 1.35 }}>{s.text}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `2px solid ${PAPER}`, paddingTop: 24 }}>
          <div style={{ fontSize: 32, fontWeight: 900 }}>AVIAN SINGH</div>
          <div style={{ fontSize: 24, fontWeight: 600, color: ASH }}>{o.source}</div>
        </div>
      </div>
    ),
    { width: 1080, height: 1350, fonts: fonts(a) },
  );
}
