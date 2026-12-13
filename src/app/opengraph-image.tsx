import { OG_SIZE, ogImage } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Avian Singh: Build the team. Close the deal. Show the work.';
export default function Image() {
  return ogImage({ label: 'Dealmaker · Operator · Toronto', title: 'Build the team. Close the deal. Show the work.', footer: '100+ businesses consulted on. Deals, speaking, Alpha Training.' });
}
