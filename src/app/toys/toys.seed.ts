import { Toy } from './toy';

/** The toy catalog at the start of every session. */
export const TOYS: readonly Toy[] = [
  { id: 1, name: 'Rocking horse', category: 'Classic', stock: 12 },
  { id: 2, name: 'Zebra plush', category: 'Plush', stock: 40 },
  { id: 3, name: 'yo-yo', category: 'Classic', stock: 150 },
  { id: 4, name: 'Telescope', category: 'Science', stock: 3 },
  { id: 5, name: 'Chemistry set', category: 'Science', stock: 0 },
  { id: 6, name: 'Wooden train', category: 'Classic', stock: 25 },
  { id: 7, name: 'e-reader', category: 'Electronics', stock: 8 },
  { id: 8, name: 'Robot kit', category: 'Electronics', stock: 5 },
  { id: 9, name: 'Kite', category: 'Outdoor', stock: 60 },
  { id: 10, name: 'Snow sled', category: 'Outdoor', stock: 0 },
];
