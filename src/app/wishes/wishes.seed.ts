import { Wish } from './wish';

/** The wishes at the start of every session. */
export const WISHES: readonly Wish[] = [
  { id: 1, childId: 1, toyId: 4, status: 'REQUESTED' },
  { id: 2, childId: 1, toyId: 8, status: 'PACKED' },
  { id: 3, childId: 2, toyId: 5, status: 'REQUESTED' },
  { id: 4, childId: 3, toyId: 8, status: 'REQUESTED' },
  { id: 5, childId: 3, toyId: 7, status: 'PACKED' },
  { id: 6, childId: 4, toyId: 10, status: 'REQUESTED' },
  { id: 7, childId: 5, toyId: 2, status: 'PACKED' },
  { id: 8, childId: 5, toyId: 9, status: 'REQUESTED' },
  { id: 9, childId: 6, toyId: 1, status: 'REQUESTED' },
  { id: 10, childId: 6, toyId: 3, status: 'PACKED' },
  { id: 11, childId: 7, toyId: 5, status: 'REQUESTED' },
  { id: 12, childId: 8, toyId: 6, status: 'REQUESTED' },
  { id: 13, childId: 8, toyId: 2, status: 'REQUESTED' },
];
