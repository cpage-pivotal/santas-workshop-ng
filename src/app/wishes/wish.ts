/** How far the elves have got with a wish. */
export type WishStatus = 'REQUESTED' | 'PACKED' | 'DELIVERED';

export interface Wish {
  readonly id: number;
  readonly childId: number;
  readonly toyId: number;
  readonly status: WishStatus;
}

/** A wish on a child's page, with its toy. */
export interface WishlistItem {
  readonly id: number;
  readonly toy: string;
  readonly category: string;
  readonly status: WishStatus;
}
