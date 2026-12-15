import { describe, expect, it } from 'vitest';
import { getEssays, getPlaybooks, getProof, getMedia, getTagHubs, guardPlaceholders, relatedEssays } from '@/lib/content';
import { PILLARS } from '@/lib/pillars';
import { PROOF, CAREER, ADVISORY, SCOPE_NOTE, WESTRIDGE_SINCE } from '@/lib/proof';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { EUSEBIO, FLAGS, HOT_FOOT, showEusebio, showHotFoot } from '@/lib/flags';
import { READING, SHELF_CATEGORIES } from '@/lib/life';
import { SITE } from '@/lib/site';
import { TOPICS } from '@/lib/bios';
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
  it('never names former employers, clients, projects, counterparties or the brokerage (Avian, 2026-12-12 and 2026-12-15)', () => {
    const everything = text + JSON.stringify([TOPICS, SITE.description, ADVISORY, READING]);
    expect(everything).not.toMatch(/HUCON|Billion|Tricity|Plaza REIT|Crosslinx|Eglinton|Ashbridges|(?<!Benjamin )\bGraham\b|CBRE|Brookfield/);
  });
  it('Option A (2026-12-15): no real estate trade is cited and nothing markets real estate trading services', () => {
    const everything = text + JSON.stringify([TOPICS, SITE.description, ADVISORY]);
    // The CA$40M acquisition was a trade through his brokerage: citing it would be advertising that must name the brokerage.
    expect(everything).not.toMatch(/CA\$40|\$40 ?M\b|40 million|retail plaza|public REIT/i);
    // No invitation to list, buy or sell property through Avian, and no listings.
    expect(everything).not.toMatch(/list (your|a) property|listing alert|sell your (property|building)|buy (a|your) property|property listings? (with|through) (me|Avian)|REALTOR/i);
    expect(SCOPE_NOTE).toMatch(/^Avian Singh .*Nothing on this site is an offer/);
    expect(SCOPE_NOTE).toMatch(/real estate brokerage services/);
  });
  it('one story: Westridge since 2020, the engagements were contracts, and no incorporation date is claimed', () => {
    expect(WESTRIDGE_SINCE).toBe(2020);
    const w = CAREER.find((c) => c.org.startsWith('Westridge'));
    expect(w?.when).toBe('2020–present');
    expect(w?.points.join(' ')).toMatch(/contract/);
    expect(text).not.toMatch(/Director of Sales/);
    expect(text).not.toMatch(/incorporated (in|on) 20\d\d/i);
    for (const b of [BIOS.oneLine, BIOS.short, BIOS.medium, BIOS.long.join(' ')]) expect(b).toMatch(/since 2020/);
  });
  it('states the advisory facts exactly and claims no deal count, dollar total or client', () => {
    expect(ADVISORY.consulting).toBe('Consulted on 100+ businesses across industries on growth, strategy and transactions.');
    expect(ADVISORY.transactions).toMatch(/capital placement \(acquisitions\) and dispositions/);
    for (const b of [BIOS.oneLine, BIOS.short, BIOS.medium, ...BIOS.long]) expect(b).not.toMatch(/\d+\s+(transactions|deals)\b/i);
    for (const b of [BIOS.oneLine, BIOS.short, BIOS.medium, BIOS.long.join(' ')]) expect(b).toMatch(/100\+|more than 100/);
  });
  it('publication flags: on only with what they need; pending files never in public/', () => {
    const pub = (src: string) => existsSync(path.join(process.cwd(), 'public', src));
    expect(showHotFoot()).toBe(FLAGS.ventureHotFoot && HOT_FOOT.role.length > 0);
    // The Avian-only crop may sit in public/ while hidden (the repository is private since 2026-12-12).
    if (FLAGS.ventureHotFoot) expect(pub(HOT_FOOT.photo.src)).toBe(true);
    // The field photo with two athletes (minors, no consent) is never published.
    expect(pub('photos/alpha-training-field.jpg')).toBe(false);
    if (FLAGS.pressEusebio) expect(showEusebio()).toBe(true);
    expect(EUSEBIO.title).toBe('Pictured with Eusébio in Toronto, 2010 (Yahoo Sports)');
    if (FLAGS.coachingVideo) for (const f of ['alpha-training-session.mp4', 'alpha-training-session-poster.jpg']) expect(pub(`video/${f}`)).toBe(true);
  });
  it('the shelf: 25-35 books, the two musts first, every category filled, takeaways not anecdotes', () => {
    expect(READING.length).toBeGreaterThanOrEqual(25);
    expect(READING.length).toBeLessThanOrEqual(35);
    expect(READING[0]).toMatchObject({ title: 'The Art of War', author: 'Sun Tzu', must: true });
    expect(READING.find((b) => b.title === 'The Bible')?.must).toBe(true);
    for (const c of SHELF_CATEGORIES) expect(READING.some((b) => b.category === c)).toBe(true);
    expect(new Set(READING.map((b) => b.title)).size).toBe(READING.length);
    for (const b of READING) {
      expect(b.why.length).toBeGreaterThan(30);
      expect(b.why.length).toBeLessThan(160);
      // A takeaway of the book's idea, never an invented personal story.
      expect(b.why).not.toMatch(/\b(I|me|my|changed my life|when I)\b/);
    }
  });
  it('the card names no business but Westridge: Hot Foot Coffee stays out of shared copy while hidden', () => {
    if (!FLAGS.ventureHotFoot) expect(JSON.stringify([SITE.description, BIOS])).not.toMatch(/Hot Foot/);
  });
  it('The Close is on hold: no copy promises it', () => {
    expect(FLAGS.theClose).toBe(false);
    for (const b of [BIOS.oneLine, BIOS.short, BIOS.medium, ...BIOS.long]) expect(b).not.toMatch(/The Close|every other Sunday/);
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
