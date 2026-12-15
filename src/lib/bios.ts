/**
 * Bio kits for organisers, hosts and press (one line, short, medium, long). Verified facts only (Avian, 2026-12-15).
 * Former employers and clients are described, not named. Option A: no real estate trade is cited and nothing offers
 * real estate brokerage services (src/lib/proof.ts). The same story runs on LinkedIn and on Westridge's firm page.
 */
export const BIOS = {
  oneLine: 'Avian Singh is a Toronto dealmaker, advisor and operator, Founder & CEO of Westridge Holdings, his advisory practice since 2020, who has consulted on 100+ businesses on growth, strategy and transactions.',
  short:
    'Avian Singh is the Founder & CEO of Westridge Holdings, the advisory practice he has run since 2020, and a Toronto dealmaker and operator. He has consulted on more than 100 businesses across industries on growth, strategy and transactions, and advises on capital placement (acquisitions) and exits across private businesses and commercial real estate. On contract, he built a 13-person team that generated more than $3 billion in sales volume on major Toronto transit and infrastructure projects, and built the commercial platform of a $1B+ real estate and investment group from zero to 10+. Alpha Training, the youth soccer coaching practice he founded, is his passion.',
  medium:
    'Avian Singh is a Toronto dealmaker, advisor and operator, and the Founder & CEO of Westridge Holdings Inc. Westridge has been his advisory practice since 2020: he has consulted on more than 100 businesses across industries on growth, strategy and transactions, and advises on capital placement (acquisitions) and exits across private businesses and commercial real estate, often where the two overlap. He began his career at G+D (Giesecke+Devrient), where he became the youngest Senior Account Executive in the role, managing TD, PC Financial and American Express. On contract to an infrastructure company, with the title Director, he led its North American market entry and built a 13-person team that generated more than $3 billion in sales volume on major Toronto transit and infrastructure projects. On contract to a $1B+ real estate and investment group, he built the commercial platform from zero to more than ten people and a $1.2 billion pipeline; the group later granted him shares and an advisory seat. He is Manager, National & Key Accounts at Schindler. He founded Alpha Training, the youth soccer coaching practice he calls his passion.',
  long: [
    'Avian Singh is a Toronto dealmaker, advisor and operator who builds teams and helps owners and investors make capital decisions. He is the Founder & CEO of Westridge Holdings Inc., his advisory practice since 2020 and the company that holds his investments, and Manager, National & Key Accounts at Schindler.',
    'Through Westridge he has consulted on more than 100 businesses in all kinds of industries on growth, strategy and transactions, and he advises on capital placement (acquisitions) and exits across private businesses and commercial real estate, often in the overlap of the two.',
    'He began his career in enterprise financial services at G+D (Giesecke+Devrient), where he became the youngest Senior Account Executive in the role, managing TD, PC Financial and American Express and signing and onboarding new bank clients.',
    'On contract to an infrastructure company, with the title Director, he led its North American market entry and built and led a 13-person team that generated more than $3 billion in sales volume on major Toronto transit and infrastructure projects.',
    'On contract to a $1B+ real estate and investment group, he built the commercial platform from zero to more than ten people and a $1.2 billion pipeline. The group later granted him shares and an advisory seat; Westridge holds his interest.',
    'Alpha Training is his passion. He founded it to give back, coaching young soccer players in the Greater Toronto Area.',
    'The books he recommends are at aviansingh.com/reading.',
  ],
} as const;

export const TOPICS = [
  { title: 'Building a sales team from zero', text: 'The first ten seats, in order: who to hire first, what to avoid, and the operating rhythm that holds a team together. From building a 13-person team and a commercial function from zero to 10+.', for: 'Sales kickoffs, founder events, leadership offsites' },
  { title: 'Market entry is a sales problem first', text: 'Why the first customers in a new market buy you before they buy your product, and how to sequence entry. From leading an infrastructure company’s North American market entry.', for: 'Industry conferences, international expansion programmes' },
  { title: 'Closing deals with many parties', text: 'The yes map: every party who can stop a deal and what they need. Pipeline discipline and the late re-trade. From $3B+ in sales volume, a $1.2B pipeline and advisory work on acquisitions and exits.', for: 'Real estate and infrastructure events, dealmaker panels' },
  { title: 'Building a firm in public', text: 'Borrowing trust without overclaiming, the day-one operating system, and what a founder should never share. The Westridge story as it happens.', for: 'Founder communities, business schools, podcasts' },
  { title: 'High performance as a system', text: 'Discipline by design, coaching standards that transfer from athletes to teams, and a minimum effective week for people with full calendars.', for: 'Corporate wellness, sales teams, youth sport organisations' },
  { title: 'Early-career acceleration', text: 'Becoming the youngest in the room: preparation, reliability and precision as the fastest trust signals. From G+D.', for: 'Universities, graduate programmes, early-career networks' },
] as const;

export const FORMATS = ['Keynote (20–45 minutes)', 'Panel', 'Fireside chat', 'Workshop (half day)', 'Podcast or interview', 'Internal sales kickoff', 'Other'] as const;
