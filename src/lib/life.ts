/**
 * The Life section. Principles are Avian's own (About, "How I work"). The reading list is empty on purpose: titles
 * appear only when Avian supplies books he has read and recommends (docs/STORY_PROMPTS.md). Never invent one.
 */
export const PRINCIPLES = [
  ['Effort over excuses', 'Failure is part of anything worth doing. Not trying is the problem.'],
  ['Say it, then do it', 'If something changes, I say so first. The story never changes later.'],
  ['Stand up for people', 'How someone treats those with less power in the room is who they are.'],
  ['Tell me I can’t', 'I take it as a starting point.'],
] as const;

export interface Book {
  title: string;
  author: string;
  /** One line from Avian on why it matters. */
  why: string;
}

/** What Avian is reading. Empty until he supplies titles. */
export const READING: Book[] = [];
