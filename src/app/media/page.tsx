import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { fmtDate, SectionHead } from '@/components/blocks';
import { getMedia, getProof, type MediaItem } from '@/lib/content';
import { EUSEBIO, showEusebio } from '@/lib/flags';
import { pageMeta } from '@/lib/seo';
import { FLAGS } from '@/lib/flags';

export const metadata = pageMeta({ title: 'Media: video, podcast, shorts and interviews', description: 'Video, podcasts, short clips, interviews and press featuring Avian Singh, as they are published. Plus the media kit.', path: '/media', noindex: !FLAGS.mediaHub });

const SECTIONS: { kind: MediaItem['kind'][]; title: string; empty: string }[] = [
  { kind: ['video'], title: 'Video', empty: 'Long-form video will be published here. None is published yet.' },
  { kind: ['podcast', 'interview'], title: 'Podcasts and interviews', empty: 'Podcast episodes and interviews will be listed here as they air. None have aired yet.' },
  { kind: ['short'], title: 'Shorts', empty: 'Short clips, cut from the essays and talks, will collect here. None are published yet.' },
  { kind: ['talk'], title: 'Talks', empty: 'Recorded talks will be listed here. None are published yet.' },
];

export default function Media() {
  const items = getMedia();
  const press = getProof().press;
  return (
    <>
      <section className="section-tight">
        <div className="wrap stack-lg">
          <Breadcrumbs items={[{ name: 'Media', path: '/media' }]} />
          <p className="eyebrow">Media & speaking</p>
          <h1 className="h1">Media</h1>
          <p className="lead">Video, podcasts, shorts, interviews and press, in one place. This page lists only what is real and published, so for now it is mostly empty. The writing is where the ideas live today.</p>
          <div className="btn-row">
            <Link href="/writing" className="btn">Read the essays</Link>
            <Link href="/speaking#request" className="btn btn-ghost">Invite Avian on your show</Link>
            <Link href="/speaking#kit" className="btn btn-ghost">Media kit</Link>
          </div>
        </div>
      </section>
      {SECTIONS.map((s, i) => {
        const list = items.filter((m) => s.kind.includes(m.kind));
        return (
          <section key={s.title} className={`section-tight ${i % 2 ? '' : 'chalk'}`} aria-labelledby={`m-${i}`}>
            <div className="wrap">
              <SectionHead title={<span id={`m-${i}`}>{s.title}</span>} />
              {list.length ? (
                <ul className="list">
                  {list.map((m) => (
                    <li key={m.url} style={{ padding: '1rem 0' }}>
                      <a className="link" href={m.url} style={{ fontWeight: 800 }}>{m.title}</a> · {m.outlet} · {fmtDate(m.date)}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="empty muted">{s.empty}</p>
              )}
            </div>
          </section>
        );
      })}
      <section className="section-tight">
        <div className="wrap">
          <SectionHead title="Press" />
          {/* Moments: hidden until Avian confirms the article URL and which player he is (src/lib/flags.ts, COMPLIANCE P-21).
              Links to the article; the publication's photo is never republished here. */}
          {showEusebio() ? (
            <p style={{ marginBottom: '1.5rem' }} data-testid="moment-eusebio">
              <a className="link" href={EUSEBIO.url}>{EUSEBIO.title}</a> <span className="muted">({EUSEBIO.position})</span>
            </p>
          ) : null}
          {press.length ? (
            <ul className="list">
              {press.map((m) => (
                <li key={m.url} style={{ padding: '1rem 0' }}>
                  <a className="link" href={m.url}>{m.title}</a> · {m.outlet} · {fmtDate(m.date)}
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty muted">No press coverage is listed yet. Journalists: bios, headshots and the one-sheet are in the <Link className="link" href="/speaking#kit">media kit</Link>.</p>
          )}
        </div>
      </section>
    </>
  );
}
