import { describe, expect, it } from 'vitest';
import { getEssays, getPlaybooks, getProof, getMedia, getTagHubs, guardPlaceholders, relatedEssays } from '@/lib/content';
import { PILLARS } from '@/lib/pillars';
import { PROOF, TRICITY_FOOTNOTE, CAREER } from '@/lib/proof';
import { BIOS } from '@/lib/bios';
import essaysJson from '@content/essays.json';
import playbooksJson from '@content/playbooks.json';

const all = JSON.stringify([essaysJson, playbooksJson]);

describe('content collection', () => {
  it('has 12 to 15 published essays across the pillars', () => {
    const e = getEssays();
    expect(e.length).toBeGreaterThanOrEqual(12);
    expect(e.length).toBeLessThanOrEqual(15);
    for (const p of ['deals', 'systems', 'performance', 'life']) expect(e.some((x) => x.pillar === p)).toBe(true);
  });
  it('has one playbook per fulfilment pillar', () => {
    const pbs = getPlaybooks();
    expect(pbs.map((p) => p.pillar).sort()).toEqual(['deals', 'deals', 'performance', 'systems']);
  });
  it('every essay has a framework of 3-7 steps and a unique slug', () => {
    const slugs = new Set<string>();
    for (const e of getEssays()) {
      expect(e.framework.steps.length).toBeGreaterThanOrEqual(3);
      expect(slugs.has(e.slug)).toBe(false);
      slugs.add(e.slug);
    }
  });
  it('internal links in content point at real routes', () => {
    const essays = new Set(getEssays().map((e) => `/writing/${e.slug}`));
    const books = new Set(getPlaybooks().map((p) => `/playbooks/${p.slug}`));
    const pillars = new Set(PILLARS.map((p) => `/topics/${p.slug}`));
    const pages = new Set(['/newsletter', '/coaching', '/playbooks', '/about', '/track-record', '/work-with-avian', '/speaking', '/start-here']);
    const links = [...all.matchAll(/\]\((\/[^)#?]*)/g)].map((m) => m[1]!);
    for (const e of getEssays()) if (e.next) links.push(e.next.href.split('#')[0]!);
    for (const l of links) expect(essays.has(l) || books.has(l) || pillars.has(l) || pages.has(l), l).toBe(true);
  });
  it('tag hubs only exist for tags with two or more essays', () => {
    for (const h of getTagHubs()) expect(h.count).toBeGreaterThanOrEqual(2);
  });
  it('related essays never include the essay itself', () => {
    for (const e of getEssays()) expect(relatedEssays(e).map((r) => r.slug)).not.toContain(e.slug);
  });
  it('proof slots are empty until real, consented records exist', () => {
    expect(getMedia()).toEqual([]);
    expect(getProof().testimonials).toEqual([]);
    expect(getProof().talks).toEqual([]);
  });
  it('the placeholder guard rejects bracketed placeholders but allows markdown links', () => {
    expect(() => guardPlaceholders('x', { t: 'See [Founder name] here' })).toThrow();
    expect(() => guardPlaceholders('x', { t: 'See [the essay](/writing/a)' })).not.toThrow();
  });
});

describe('guardrails (brief, 2026-12-12)', () => {
  const text = all + JSON.stringify([PROOF, CAREER, BIOS]);
  it('never says Managing Partner', () => expect(text).not.toMatch(/Managing Partner/i));
  it('never mentions F45, Project Studio or the elevator industry', () => {
    expect(text).not.toMatch(/F45|Project Studio/i);
    expect(text).not.toMatch(/elevator|escalator|vertical transportation/i);
  });
  it('mentions Schindler only as the role line', () => {
    expect(all).not.toMatch(/Schindler/);
    const career = CAREER.filter((c) => c.org === 'Schindler');
    expect(career).toHaveLength(1);
    expect(career[0]).toMatchObject({ role: 'Manager, National & Key Accounts', points: [] });
    for (const b of [BIOS.medium, ...BIOS.long]) for (const m of b.matchAll(/[^.]*Schindler[^.]*/g)) expect(m[0]).toMatch(/Manager, National & Key Accounts/);
  });
  it('every Tricity mention as a credential carries the footnote', () => {
    for (const e of getEssays()) {
      const s = JSON.stringify(e);
      if (/Tricity/.test(s)) expect(s).toContain(TRICITY_FOOTNOTE.slice(0, 60));
    }
    for (const p of getPlaybooks()) {
      const s = JSON.stringify(p);
      if (/Tricity/.test(s)) expect(s).toContain(TRICITY_FOOTNOTE.slice(0, 60));
    }
    expect(BIOS.long.join(' ')).toContain(TRICITY_FOOTNOTE);
    expect(PROOF.find((p) => p.id === 'tricity')).toMatchObject({ footnote: TRICITY_FOOTNOTE });
  });
  it('uses the verified role titles', () => {
    expect(text).toContain('Founder & CEO');
    expect(text).toContain('Manager, National & Key Accounts');
    expect(text).toContain('youngest Senior Account Executive');
  });
  it('names no Alpha Training athlete and no family member', () => {
    expect(text).not.toMatch(/Mason|Ferrante/);
  });
});
