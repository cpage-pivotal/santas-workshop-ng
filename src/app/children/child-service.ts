import { computed, Injectable, signal } from '@angular/core';
import { Child, Standing } from './child';
import { CHILDREN } from './children.seed';

/** The list: every child, and who is nice or naughty. */
@Injectable({ providedIn: 'root' })
export class ChildService {
  private readonly children = signal<readonly Child[]>(CHILDREN);

  /** Every child, by name. */
  readonly all = computed(() => [...this.children()].sort((a, b) => a.name.localeCompare(b.name)));

  find(id: number): Child | undefined {
    return this.children().find((child) => child.id === id);
  }

  count(standing: Standing): number {
    return this.children().filter((child) => child.standing === standing).length;
  }
}
