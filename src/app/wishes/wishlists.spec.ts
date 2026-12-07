import { TestBed } from '@angular/core/testing';
import { Wishlists } from './wishlists';

describe('Wishlists', () => {
  it('counts every wish', () => {
    expect(TestBed.inject(Wishlists).count()).toBe(13);
  });

  it("lists a child's wishes with their toys, in the order they were made", () => {
    expect(TestBed.inject(Wishlists).of(1)).toEqual([
      { id: 1, toy: 'Telescope', category: 'Science', status: 'REQUESTED' },
      { id: 2, toy: 'Robot kit', category: 'Electronics', status: 'PACKED' },
    ]);
  });

  it('is empty for a child with no wishes', () => {
    expect(TestBed.inject(Wishlists).of(99)).toEqual([]);
  });
});
