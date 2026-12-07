import { computed, Injectable, signal } from '@angular/core';
import { Toy } from './toy';
import { TOYS } from './toys.seed';

/** The toy catalog, in alphabetical order. */
@Injectable({ providedIn: 'root' })
export class ToyCatalog {
  private readonly toys = signal<readonly Toy[]>(TOYS);

  readonly all = computed(() => [...this.toys()].sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0)));

  readonly count = computed(() => this.toys().length);

  find(id: number): Toy | undefined {
    return this.toys().find((toy) => toy.id === id);
  }
}
