import { CREDENTIAL_NOTE } from './proof';

/**
 * Bio kits for organisers, hosts and press (one line, short, medium, long). Verified facts only. Former employers and
 * clients are described, not named (Avian, 2026-12-12). The long bio carries the acquisition note.
 */
export const BIOS = {
  oneLine: 'Avian Singh is a Toronto dealmaker, operator and Founder & CEO of Westridge Holdings who has consulted on 100+ businesses on growth and strategy and advises on acquisitions and dispositions across businesses and commercial real estate.',
  short:
    'Avian Singh is the Founder & CEO of Westridge Holdings and a Toronto dealmaker and operator. He has consulted on more than 100 businesses across industries on growth and strategy, and advises on transactions in capital placement (acquisitions) and dispositions, mainly involving businesses and commercial real estate. He built a 13-person sales team that generated more than $3 billion in volume on major Toronto transit and infrastructure projects, and built a commercial function from zero to 10+ for a $1B+ real estate and investment group. Alpha Training, the athlete coaching practice he founded, is his passion. He writes The Close, a newsletter on deals, teams and high performance.',
  medium:
    'Avian Singh is a Toronto dealmaker and operator, and the Founder & CEO of Westridge Holdings Inc. He has consulted on more than 100 businesses across industries on growth and strategy, and advises on transactions: capital placement (acquisitions) and dispositions, mainly involving businesses and commercial real estate, often where the two overlap. He began his career at G+D (Giesecke+Devrient), where he became the youngest Senior Account Executive in the role, managing TD, PC Financial and American Express. As Director of Sales he led an infrastructure company’s North American market entry and built a 13-person team that generated more than $3 billion in sales volume on major Toronto transit and infrastructure projects. As strategic advisor to a $1B+ real estate and investment group, he built the commercial function from zero to more than ten people and a $1.2 billion pipeline. He is Manager, National & Key Accounts at Schindler. In 2020 he founded Alpha Training, the soccer performance coaching practice he calls his passion, and he writes The Close.',
  long: [
    'Avian Singh is a Toronto dealmaker and operator who builds teams and closes deals in commercial real estate, businesses and capital. He is the Founder & CEO of Westridge Holdings Inc., the firm he is building in public, and Manager, National & Key Accounts at Schindler.',
    'Across his career he has consulted on more than 100 businesses in all kinds of industries on growth and strategy, and he advises on transactions, particularly capital placement (acquisitions) and dispositions in commercial deals, mainly involving businesses and commercial real estate and often in the overlap of the two.',
    'He began his career in enterprise financial services at G+D (Giesecke+Devrient), where he became the youngest Senior Account Executive in the role, managing TD, PC Financial and American Express and signing and onboarding new bank clients.',
    'As Director of Sales, he led an infrastructure company’s North American market entry and built and led a 13-person team that generated more than $3 billion in sales volume on major Toronto transit and infrastructure projects.',
    'As strategic advisor to a $1B+ real estate and investment group, he built the commercial function from zero to more than ten people, built a $1.2 billion pipeline of acquisitions and developments, and closed a CA$40 million retail plaza acquisition with a public REIT.*',
    'Alpha Training is his passion. Since 2020 he has coached athletes through it, a referral-built soccer performance practice whose athletes have progressed into Canadian youth national-team environments, Toronto FC and professional academy pathways, and U.S. university athletics.',
    'He writes The Close, a newsletter on deals, building teams and high performance, at aviansingh.com.',
    `* ${CREDENTIAL_NOTE}`,
  ],
} as const;

export const TOPICS = [
  { title: 'Building a sales team from zero', text: 'The first ten seats, in order: who to hire first, what to avoid, and the operating rhythm that holds a team together. From building a 13-person team and a commercial function from zero to 10+.', for: 'Sales kickoffs, founder events, leadership offsites' },
  { title: 'Market entry is a sales problem first', text: 'Why the first customers in a new market buy you before they buy your product, and how to sequence entry. From leading an infrastructure company’s North American market entry.', for: 'Industry conferences, international expansion programmes' },
  { title: 'Closing deals with many parties', text: 'The yes map: every party who can stop a deal and what they need. Pipeline discipline and the late re-trade. From $3B+ in sales volume, a $1.2B pipeline and buy- and sell-side transaction work.', for: 'Real estate and infrastructure events, dealmaker panels' },
  { title: 'Building a firm in public', text: 'Borrowing trust without overclaiming, the day-one operating system, and what a founder should never share. The Westridge story as it happens.', for: 'Founder communities, business schools, podcasts' },
  { title: 'High performance as a system', text: 'Discipline by design, coaching standards that transfer from athletes to teams, and a minimum effective week for people with full calendars.', for: 'Corporate wellness, sales teams, youth sport organisations' },
  { title: 'Early-career acceleration', text: 'Becoming the youngest in the room: preparation, reliability and precision as the fastest trust signals. From G+D.', for: 'Universities, graduate programmes, early-career networks' },
] as const;

export const FORMATS = ['Keynote (20–45 minutes)', 'Panel', 'Fireside chat', 'Workshop (half day)', 'Podcast or interview', 'Internal sales kickoff', 'Other'] as const;
