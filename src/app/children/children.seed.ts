import { Child } from './child';

/** The children on the list at the start of every session: the workshop keeps nothing between visits. */
export const CHILDREN: readonly Child[] = [
  { id: 1, name: 'Ada Lovelace', city: 'London', standing: 'NICE' },
  { id: 2, name: 'Linus Pauling', city: 'Portland', standing: 'NICE' },
  { id: 3, name: 'Grace Hopper', city: 'New York', standing: 'NICE' },
  { id: 4, name: 'Tommy Tinkerton', city: 'Leeds', standing: 'NAUGHTY' },
  { id: 5, name: 'Mira Okafor', city: 'Lagos', standing: 'NICE' },
  { id: 6, name: 'Kenji Watanabe', city: 'Osaka', standing: 'NICE' },
  { id: 7, name: 'Pip Mischief', city: 'Dublin', standing: 'NAUGHTY' },
  { id: 8, name: 'Sofia Marquez', city: 'Valencia', standing: 'NICE' },
];
