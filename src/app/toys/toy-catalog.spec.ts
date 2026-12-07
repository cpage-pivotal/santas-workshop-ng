import { TestBed } from '@angular/core/testing';
import { ToyCatalog } from './toy-catalog';

describe('ToyCatalog', () => {
  it('holds the ten toys of the seed', () => {
    expect(TestBed.inject(ToyCatalog).count()).toBe(10);
  });

  it('lists the toys in order of name', () => {
    const names = TestBed.inject(ToyCatalog).all().map((toy) => toy.name);

    const some = ['Chemistry set', 'Kite', 'Telescope'];
    expect(names[0]).toBe('Chemistry set');
    expect(names.filter((name) => some.includes(name))).toEqual(some);
  });

  it('finds a toy by id', () => {
    expect(TestBed.inject(ToyCatalog).find(4)).toMatchObject({ name: 'Telescope', stock: 3 });
    expect(TestBed.inject(ToyCatalog).find(99)).toBeUndefined();
  });
});
