/**
 * The Life section. Principles are Avian's own (About, "How I work").
 *
 * The shelf: books Avian recommends. He asked for The Art of War and the Bible as musts and left the rest of the
 * selection to the team (2026-12-12), across strategy, leadership, sales, marketing, business, money, persuasion,
 * mindset and deals. Real, canonical titles with correct authors only. Each "why" states the book's own idea as a
 * takeaway; never a personal anecdote attributed to Avian.
 */
export const PRINCIPLES = [
  ['Effort over excuses', 'Failure is part of anything worth doing. Not trying is the problem.'],
  ['Say it, then do it', 'If something changes, I say so first. The story never changes later.'],
  ['Stand up for people', 'How someone treats those with less power in the room is who they are.'],
  ['Tell me I can’t', 'I take it as a starting point.'],
] as const;

export const SHELF_CATEGORIES = [
  'Strategy',
  'Faith & foundation',
  'Leadership',
  'Sales',
  'Marketing',
  'Business & operating',
  'Money & investing',
  'Persuasion & negotiation',
  'Mindset & performance',
  'Deals',
] as const;
export type ShelfCategory = (typeof SHELF_CATEGORIES)[number];

export interface Book {
  title: string;
  author: string;
  category: ShelfCategory;
  /** One line: the book's central idea, as a takeaway. */
  why: string;
  /** Avian's two non-negotiables. */
  must?: boolean;
}

export const READING: Book[] = [
  { category: 'Strategy', title: 'The Art of War', author: 'Sun Tzu', must: true, why: 'Win before the battle starts: know the ground, know yourself and the other side, and fight only when the outcome is already decided.' },
  { category: 'Strategy', title: 'Good Strategy Bad Strategy', author: 'Richard Rumelt', why: 'A strategy is a diagnosis, a guiding policy and coherent action. Goals and slogans are not strategy.' },
  { category: 'Strategy', title: 'The 48 Laws of Power', author: 'Robert Greene', why: 'Power has rules whether you like them or not. Learn them so you can see the game being played around you.' },

  { category: 'Faith & foundation', title: 'The Bible', author: 'Scripture', must: true, why: 'The foundation: character, humility, service and keeping your word, long before any of it is good business.' },
  { category: 'Faith & foundation', title: 'Meditations', author: 'Marcus Aurelius', why: 'Control your judgement and your effort; let go of the rest. Written by an emperor, for himself.' },

  { category: 'Leadership', title: 'Extreme Ownership', author: 'Jocko Willink and Leif Babin', why: 'There are no bad teams, only bad leaders. Own everything in your world, including what went wrong.' },
  { category: 'Leadership', title: 'The Hard Thing About Hard Things', author: 'Ben Horowitz', why: 'There is no formula for the worst days of building a company. Tell the truth, make the call and keep going.' },
  { category: 'Leadership', title: 'High Output Management', author: 'Andrew S. Grove', why: "A manager's output is the output of the team. Measure it, and spend your time where it moves the most." },

  { category: 'Sales', title: '$100M Offers', author: 'Alex Hormozi', why: 'Make an offer so good people feel stupid saying no: raise the dream outcome and the certainty, cut the time and effort.' },
  { category: 'Sales', title: 'The Challenger Sale', author: 'Matthew Dixon and Brent Adamson', why: 'The best reps teach the customer something new, tailor it, and take control of the sale instead of just building rapport.' },
  { category: 'Sales', title: 'SPIN Selling', author: 'Neil Rackham', why: 'Large deals are won with questions: situation, problem, implication, need-payoff. Let the buyer state the value.' },

  { category: 'Marketing', title: 'Positioning: The Battle for Your Mind', author: 'Al Ries and Jack Trout', why: 'Marketing is a battle for a place in the prospect’s mind. Own one word, and be first in a category.' },
  { category: 'Marketing', title: '$100M Leads', author: 'Alex Hormozi', why: 'There are four ways to get leads: warm outreach, content, cold outreach and paid ads. Do them more, better and longer.' },
  { category: 'Marketing', title: 'This Is Marketing', author: 'Seth Godin', why: 'Pick the smallest viable audience and serve it so well they tell others. Marketing is change you make for someone.' },

  { category: 'Business & operating', title: 'Good to Great', author: 'Jim Collins', why: 'Right people first, then direction. Confront the brutal facts, find your hedgehog, and let the flywheel compound.' },
  { category: 'Business & operating', title: 'Zero to One', author: 'Peter Thiel with Blake Masters', why: 'Competition is for losers. Build something new enough to own its market, and know the secret others miss.' },
  { category: 'Business & operating', title: 'The Lean Startup', author: 'Eric Ries', why: 'Build, measure, learn. Test the riskiest assumption with the smallest product before you scale anything.' },
  { category: 'Business & operating', title: 'The E-Myth Revisited', author: 'Michael E. Gerber', why: 'Work on the business, not just in it. Systems let a company run without the owner doing every job.' },
  { category: 'Business & operating', title: 'Shoe Dog', author: 'Phil Knight', why: 'The founding of Nike: years of near-bankruptcy, borrowed money and stubborn belief before it looked inevitable.' },

  { category: 'Money & investing', title: 'The Most Important Thing', author: 'Howard Marks', why: 'Second-level thinking wins: know what the price already assumes, respect risk and cycles, and avoid the losers.' },
  { category: 'Money & investing', title: 'The Intelligent Investor', author: 'Benjamin Graham', why: 'Price is what you pay, value is what you get: insist on a margin of safety and let Mr. Market serve you, not lead you.' },
  { category: 'Money & investing', title: 'The Psychology of Money', author: 'Morgan Housel', why: 'Wealth is mostly behaviour: avoid ruin, give compounding time, and know what enough is.' },
  { category: 'Money & investing', title: 'The Outsiders', author: 'William N. Thorndike Jr.', why: 'The best CEOs were capital allocators first: buybacks, disciplined acquisitions and lean headquarters.' },
  { category: 'Money & investing', title: 'Poor Charlie’s Almanack', author: 'Charlie Munger', why: 'Build a latticework of mental models, invert every problem, and avoid stupidity before chasing brilliance.' },

  { category: 'Persuasion & negotiation', title: 'Influence', author: 'Robert B. Cialdini', why: 'Reciprocity, commitment, social proof, authority, liking and scarcity: the levers behind every yes.' },
  { category: 'Persuasion & negotiation', title: 'Never Split the Difference', author: 'Chris Voss with Tahl Raz', why: 'Negotiation is tactical empathy: label emotions, mirror, and aim for “that’s right” before you ask for anything.' },
  { category: 'Persuasion & negotiation', title: 'Getting to Yes', author: 'Roger Fisher, William Ury and Bruce Patton', why: 'Separate the people from the problem, negotiate on interests not positions, and know your best alternative.' },
  { category: 'Persuasion & negotiation', title: 'How to Win Friends and Influence People', author: 'Dale Carnegie', why: 'Be genuinely interested in people, talk in terms of what they want, and never make them lose face.' },

  { category: 'Mindset & performance', title: 'Can’t Hurt Me', author: 'David Goggins', why: 'When you think you are done, you are at about 40 percent. Callus the mind through deliberate hard things.' },
  { category: 'Mindset & performance', title: 'Atomic Habits', author: 'James Clear', why: 'Small habits compound. Make the good ones obvious, attractive, easy and satisfying, and build them into who you are.' },
  { category: 'Mindset & performance', title: 'The Obstacle Is the Way', author: 'Ryan Holiday', why: 'Perception, action and will: the thing in the way becomes the path, if you choose how to meet it.' },

  { category: 'Deals', title: 'Barbarians at the Gate', author: 'Bryan Burrough and John Helyar', why: 'The RJR Nabisco buyout: what ego, leverage and a bidding war do to a deal, and to the people in the room.' },
  { category: 'Deals', title: 'Built to Sell', author: 'John Warrillow', why: 'A business is worth more when it runs without its owner: standardise the offer and build recurring revenue.' },
  { category: 'Deals', title: 'Buy Then Build', author: 'Walker Deibel', why: 'Acquire a profitable small business instead of starting from zero, and build from a base that already works.' },
];

export const SHELF_SIZE = READING.length;

export const shelfByCategory = () => SHELF_CATEGORIES.map((c) => ({ category: c, books: READING.filter((b) => b.category === c) })).filter((g) => g.books.length > 0);
