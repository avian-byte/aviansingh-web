import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Essay, Playbook } from '@/lib/content';
import { pillar } from '@/lib/pillars';
import { PROOF, CREDENTIAL_NOTE } from '@/lib/proof';
import { HOT_FOOT, showHotFoot } from '@/lib/flags';
import { PORTRAIT, type PortraitKind, WESTRIDGE, westridgeUrl } from '@/lib/site';
import { TrackedLink } from './TrackedLink';

export const fmtDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export function SectionHead({ eyebrow, title, intro, action }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; action?: ReactNode }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: '1.5rem', marginBottom: 'clamp(2rem,4vw,3rem)' }}>
      <div className="stack" style={{ maxWidth: '62ch' }}>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 className="h2">{title}</h2>
        {intro ? <p className="lead">{intro}</p> : null}
      </div>
      {action}
    </div>
  );
}

/** The verified numbers. The CA$40M acquisition carries its footnote marker and the footnote prints below. */
export function ProofBar({ showFootnote = true }: { showFootnote?: boolean }) {
  return (
    <div>
      <div className="proof">
        {PROOF.map((p) => (
          <div key={p.id}>
            <span className="num">
              {p.value}
              {'footnote' in p ? (
                <sup className="fnref">
                  <a href="#fn-acquisition" aria-label="Footnote 1">¹</a>
                </sup>
              ) : null}
            </span>
            <p>{p.label}</p>
          </div>
        ))}
      </div>
      {showFootnote ? (
        <p className="fn" id="fn-acquisition">
          ¹ {CREDENTIAL_NOTE}
        </p>
      ) : null}
    </div>
  );
}

export function Portrait({ priority = false, kind = 'hero', sizes = '(min-width: 960px) 40vw, 92vw', caption }: { priority?: boolean; kind?: PortraitKind; sizes?: string; caption?: ReactNode }) {
  const p = PORTRAIT[kind];
  return (
    <figure className="portrait-frame" style={{ margin: 0 }}>
      <Image src={p.src} alt={p.alt} width={p.width} height={p.height} priority={priority} fetchPriority={priority ? 'high' : undefined} sizes={sizes} quality={80} />
      {caption ? <figcaption className="portrait-cap">{caption}</figcaption> : null}
    </figure>
  );
}

/** A captioned photograph (lifestyle, venture). Captions are factual and short. */
export function Photo({ src, width, height, alt, caption, sizes = '(min-width: 960px) 30vw, 46vw', className, priority = false }: { src: string; width: number; height: number; alt: string; caption?: string; sizes?: string; className?: string; priority?: boolean }) {
  return (
    <figure className={`photo ${className ?? ''}`.trim()}>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} quality={78} priority={priority} fetchPriority={priority ? 'high' : undefined} />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function Ventures({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const hotFoot = showHotFoot();
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <div className="grid g3 ventures">
      <a className="card venture" href={westridgeUrl('', 'ventures')} data-testid="venture-westridge">
        <p className="meta">Deals & business · Founder & CEO</p>
        <H className="h3">Westridge Holdings</H>
        <p>The firm I founded. It advises owners, investors and enterprises on acquisitions, dispositions and commercial real estate, and invests in real assets and private businesses.</p>
        <span className="go arrow">Visit Westridge</span>
      </a>
      <Link className="card venture v-ink" href="/coaching">
        <p className="meta">High performance · Founder and coach</p>
        <H className="h3">Alpha Training</H>
        <p>My passion. Soccer performance coaching since 2020: physical, technical and mental performance trained as one system. Grown entirely by referral.</p>
        <span className="go arrow">Coaching enquiries</span>
      </Link>
      {hotFoot ? (
        <a className="card venture" href={HOT_FOOT.url} rel="noopener" data-testid="venture-hot-foot">
          <p className="meta">Consumer · {HOT_FOOT.role}</p>
          <H className="h3">{HOT_FOOT.name}</H>
          <p>{HOT_FOOT.text}</p>
          <span className="go arrow">Visit {HOT_FOOT.name}</span>
        </a>
      ) : null}
    </div>
  );
}

/** Hot Foot Coffee feature: Avian-only booth crop (the co-founder is not pictured) and the facts from the brand's signage. */
export function HotFootFeature({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  if (!showHotFoot()) return null;
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <div className="split hotfoot" data-testid="hot-foot-feature">
      <div className="stack">
        <p className="eyebrow">{HOT_FOOT.role}, {HOT_FOOT.name}</p>
        <H className={headingLevel === 2 ? 'h2' : 'h3'}>Barista-quality espresso, <em>on the go.</em></H>
        <p className="muted">I co-founded {HOT_FOOT.name} in Toronto in 2023. The product is a premium handheld espresso machine: Nespresso-pod compatible, pulls a double shot, and travels anywhere a bag does.</p>
        <ul className="facts">
          <li>Based in Toronto, est. 2023</li>
          <li>Nespresso-pod compatible</li>
          <li>Double-shot espresso</li>
          <li>Travel friendly</li>
        </ul>
        <p>
          <a href={HOT_FOOT.url} className="link arrow" rel="noopener">hotfootcoffee.com</a>
        </p>
      </div>
      <Photo {...HOT_FOOT.photo} caption="At a Hot Foot Coffee trade-show booth" sizes="(min-width: 1280px) 420px, (min-width: 960px) 34vw, 92vw" className="hotfoot-photo" />
    </div>
  );
}

export function EssayList({ essays, showPillar = true }: { essays: Essay[]; showPillar?: boolean }) {
  return (
    <ul className="list">
      {essays.map((e) => (
        <li key={e.slug}>
          <Link className="row" href={`/writing/${e.slug}`}>
            <span className="tag">{showPillar ? pillar(e.pillar)?.name : fmtDate(e.date)}</span>
            <span>
              <span className="title">{e.title}</span>
              <span className="muted serif" style={{ display: 'block', marginTop: '0.25rem' }}>{e.dek}</span>
            </span>
            <span className="muted small">{e.readingMinutes} min</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Book-style cover for a playbook: the lead magnet as an object. */
export function PlaybookCover({ p, headingLevel = 3 }: { p: Playbook; headingLevel?: 2 | 3 }) {
  const words = p.title.split(' ');
  const last = words.pop();
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <Link href={`/playbooks/${p.slug}`} className="cover-wrap" data-testid={`playbook-${p.slug}`}>
      <div className="cover" aria-hidden="true">
        <span className="eyebrow">Free playbook</span>
        <span className="t">
          {words.join(' ')} <em>{last}</em>
        </span>
        <span className="small" style={{ fontWeight: 800 }}>AVIAN SINGH</span>
      </div>
      <div className="stack">
        <p className="eyebrow">{pillar(p.pillar)?.name}</p>
        <H className="h3">{p.title}</H>
        <p className="muted">{p.subtitle}</p>
      </div>
    </Link>
  );
}

export function Framework({ e }: { e: Pick<Essay, 'framework' | 'slug'> }) {
  return (
    <aside className="framework" aria-label={`Framework: ${e.framework.title}`}>
      <p className="eyebrow">The framework</p>
      <h2 className="h3" style={{ marginTop: '0.5rem', fontSize: '1.6rem' }}>{e.framework.title}</h2>
      <ol>
        {e.framework.steps.map((s) => (
          <li key={s.title}>
            <div>
              <strong>{s.title}</strong>
              <span>{s.text}</span>
            </div>
          </li>
        ))}
      </ol>
      <p className="small" style={{ marginTop: '1rem' }}>
        <a className="link" href={`/writing/${e.slug}/framework.png`} download>
          Download this framework as an image
        </a>
      </p>
    </aside>
  );
}

/** Hand-off to Westridge for anything that is a deal. Tracked as a cta_click so referrals can be counted. */
export function WestridgeHandoff({ placement, title = 'Selling, buying or valuing a business or property?', path = WESTRIDGE.contactPath }: { placement: string; title?: string; path?: string }) {
  return (
    <div className="card" style={{ borderColor: 'var(--ink)', background: 'var(--chalk)' }}>
      <p className="meta">Deals are handled by Westridge</p>
      <h3 className="h3">{title}</h3>
      <p>
        Westridge Holdings is the firm I founded. Deal enquiries go to Westridge, confidentially, so they are handled under its own engagement terms and conflict rules.
      </p>
      <TrackedLink href={westridgeUrl(path, placement)} cta={`westridge-${placement}`} placement={placement} className="btn" external>
        Talk to Westridge
      </TrackedLink>
    </div>
  );
}
