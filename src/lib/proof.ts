/**
 * The verified proof points (strategy/02, proof inventory). Every figure on the site comes from here, so a change is
 * made once. The Tricity credential always carries its footnote.
 */
export const TRICITY_FOOTNOTE = 'Advised by Avian Singh as strategic advisor to Billion Group; brokerage services provided by Billion Realty Inc., Brokerage.';

export const PROOF = [
  { value: '$3B+', label: 'in sales volume led as Director of Sales at HUCON, on Toronto transit and infrastructure projects', id: 'hucon-volume' },
  { value: '13', label: 'people on the HUCON sales team he built and led through North American market entry', id: 'hucon-team' },
  { value: '0 → 10+', label: 'the commercial function he built from zero as strategic advisor to Billion Group', id: 'billion-team' },
  { value: '$1.2B', label: 'pipeline built for Billion Group, a $1B+ real estate and investment group', id: 'billion-pipeline' },
  { value: 'CA$40M', label: 'Tricity Plaza acquisition with Plaza REIT, closed', id: 'tricity', footnote: TRICITY_FOOTNOTE },
] as const;

export const CAREER = [
  {
    when: 'Now',
    org: 'Westridge Holdings Inc.',
    role: 'Founder & CEO',
    points: ['Founded Westridge, a Toronto holding company that advises owners, investors and enterprises on transactions and invests in real assets and private businesses.', 'Building the firm in public: the playbook, the systems, the lessons.'],
  },
  {
    when: '2026–present',
    org: 'Schindler',
    role: 'Manager, National & Key Accounts',
    points: [],
  },
  {
    when: 'Before Westridge',
    org: 'Billion Group',
    role: 'Strategic advisor',
    points: [
      'Strategic advisor to Billion Group, a $1B+ real estate and investment group.',
      'Built the commercial function from zero to 10+ people.',
      'Built a $1.2B pipeline of acquisitions and developments.',
      'Worked alongside CBRE, Brookfield and Plaza.',
      'Closed the CA$40M Tricity Plaza acquisition with Plaza REIT.¹',
    ],
  },
  {
    when: 'Earlier',
    org: 'HUCON',
    role: 'Director of Sales',
    points: [
      'Led HUCON’s North American market entry.',
      'Built and led a 13-person sales team.',
      '$3B+ in sales volume.',
      'Clients and projects including Graham, Crosslinx Transit Solutions (Eglinton Crosstown) and Ashbridges Bay, in Toronto transit and infrastructure.',
    ],
  },
  {
    when: 'Where it started',
    org: 'G+D (Giesecke+Devrient)',
    role: 'Senior Account Executive',
    points: ['The youngest Senior Account Executive in the role.', 'Managed TD, PC Financial and American Express.', 'Signed and onboarded new bank clients.'],
  },
] as const;

export const ALPHA = {
  name: 'Alpha Training',
  since: 2020,
  facts: [
    'Founded in 2020 in the Greater Toronto Area and grown entirely by referral.',
    'Athletes have progressed into Canadian youth national-team environments, Toronto FC and professional academy pathways, and U.S. university athletics.',
    'Physical, technical and mental performance are trained together, as one system, not as separate programmes.',
    'Individual and small-group training in movement, speed and acceleration, agility, coordination, conditioning, strength and soccer performance.',
    'Athletes from age 8 through advanced competitive levels, coached to their stage of development.',
    'Parents get clear development priorities and regular progress updates.',
  ],
} as const;
