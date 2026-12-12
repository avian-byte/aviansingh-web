import { TRICITY_FOOTNOTE } from './proof';

/**
 * Bio kits for organisers, hosts and press (short, medium, long). Verified facts only (strategy/02 proof inventory).
 * The long bio carries the Tricity footnote; the short and medium bios do not cite the transaction.
 */
export const BIOS = {
  oneLine: 'Avian Singh is a Toronto dealmaker and operator, Founder & CEO of Westridge Holdings, who writes about closing deals, building sales teams and high performance.',
  short:
    'Avian Singh is the Founder & CEO of Westridge Holdings and a Toronto dealmaker and operator. He has led sales across more than $3 billion in volume on Toronto transit and infrastructure projects, built a commercial function from zero to 10+ for a $1B+ real estate and investment group, and coaches athletes through Alpha Training. He writes The Close, a newsletter on deals, teams and high performance.',
  medium:
    'Avian Singh is a Toronto dealmaker and operator, and the Founder & CEO of Westridge Holdings Inc. He began his career at G+D (Giesecke+Devrient), where he became the youngest Senior Account Executive in the role, managing TD, PC Financial and American Express. As Director of Sales at HUCON he led the company’s North American market entry, built and led a 13-person team, and delivered more than $3 billion in sales volume on Toronto transit and infrastructure projects including the Eglinton Crosstown and Ashbridges Bay. As strategic advisor to Billion Group, a $1B+ real estate and investment group, he built the commercial function from zero to more than ten people and a $1.2 billion pipeline. He is Manager, National & Key Accounts at Schindler, founded Alpha Training, a soccer performance coaching practice, in 2020, and writes The Close.',
  long: [
    'Avian Singh is a Toronto dealmaker and operator who builds teams and closes deals across infrastructure, real estate and M&A. He is the Founder & CEO of Westridge Holdings Inc., the firm he is building in public, and Manager, National & Key Accounts at Schindler.',
    'He began his career in enterprise financial services at G+D (Giesecke+Devrient), where he became the youngest Senior Account Executive in the role, managing TD, PC Financial and American Express and signing and onboarding new bank clients.',
    'As Director of Sales at HUCON, he led the company’s North American market entry and built and led a 13-person team across more than $3 billion in sales volume, with clients and projects including Graham, Crosslinx Transit Solutions on the Eglinton Crosstown, and Ashbridges Bay.',
    'As strategic advisor to Billion Group, a $1B+ real estate and investment group, he built the commercial function from zero to more than ten people, built a $1.2 billion pipeline, worked alongside CBRE, Brookfield and Plaza, and closed the CA$40 million Tricity Plaza acquisition with Plaza REIT.*',
    'Since 2020 he has coached athletes through Alpha Training, a referral-built soccer performance practice whose athletes have progressed into Canadian youth national-team environments, Toronto FC and professional academy pathways, and U.S. university athletics.',
    'He writes The Close, a newsletter on deals, building teams and high performance, at aviansingh.com.',
    `* ${TRICITY_FOOTNOTE}`,
  ],
} as const;

export const TOPICS = [
  { title: 'Building a sales team from zero', text: 'The first ten seats, in order: who to hire first, what to avoid, and the operating rhythm that holds a team together. From building a 13-person team and a commercial function from zero to 10+.', for: 'Sales kickoffs, founder events, leadership offsites' },
  { title: 'Market entry is a sales problem first', text: 'Why the first customers in a new market buy you before they buy your product, and how to sequence entry. From leading HUCON’s North American market entry.', for: 'Industry conferences, international expansion programmes' },
  { title: 'Closing deals with many parties', text: 'The yes map: every party who can stop a deal and what they need. Pipeline discipline and the late re-trade. From $3B+ in sales volume and a $1.2B pipeline.', for: 'Real estate and infrastructure events, dealmaker panels' },
  { title: 'Building a firm in public', text: 'Borrowing trust without overclaiming, the day-one operating system, and what a founder should never share. The Westridge story as it happens.', for: 'Founder communities, business schools, podcasts' },
  { title: 'High performance as a system', text: 'Discipline by design, coaching standards that transfer from athletes to teams, and a minimum effective week for people with full calendars.', for: 'Corporate wellness, sales teams, youth sport organisations' },
  { title: 'Early-career acceleration', text: 'Becoming the youngest in the room: preparation, reliability and precision as the fastest trust signals. From G+D.', for: 'Universities, graduate programmes, early-career networks' },
] as const;

export const FORMATS = ['Keynote (20–45 minutes)', 'Panel', 'Fireside chat', 'Workshop (half day)', 'Podcast or interview', 'Internal sales kickoff', 'Other'] as const;
