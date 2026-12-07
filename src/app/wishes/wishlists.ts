import { computed, inject, Injectable, signal } from '@angular/core';
import { ToyCatalog } from '../toys/toy-catalog';
import { Wish, WishlistItem } from './wish';
import { WISHES } from './wishes.seed';

/** Every child's wishlist: what they asked for, by toy. */
@Injectable({ providedIn: 'root' })
export class Wishlists {
  private readonly catalog = inject(ToyCatalog);
  private readonly wishes = signal<readonly Wish[]>(WISHES);

  readonly count = computed(() => this.wishes().length);

  of(childId: number): WishlistItem[] {
    return this.wishes()
      .filter((wish) => wish.childId === childId)
      .map((wish) => {
        const toy = this.catalog.find(wish.toyId);
        return { id: wish.id, toy: toy?.name ?? 'Unknown toy', category: toy?.category ?? '', status: wish.status };
      });
  }
}
