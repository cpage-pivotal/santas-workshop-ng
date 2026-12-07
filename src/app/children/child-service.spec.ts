import { TestBed } from '@angular/core/testing';
import { ChildService } from './child-service';

describe('ChildService', () => {
  const service = () => TestBed.inject(ChildService);

  it('lists every child by name', () => {
    const names = service().all().map((child) => child.name);

    expect(names).toHaveLength(8);
    expect(names[0]).toBe('Ada Lovelace');
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  it('counts the nice and the naughty', () => {
    expect(service().count('NICE')).toBe(6);
    expect(service().count('NAUGHTY')).toBe(2);
  });

  it('finds a child by id, and none that is not on the list', () => {
    expect(service().find(4)).toMatchObject({ name: 'Tommy Tinkerton', city: 'Leeds', standing: 'NAUGHTY' });
    expect(service().find(99)).toBeUndefined();
  });
});
