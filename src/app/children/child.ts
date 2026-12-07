/** Where a child stands on the list, checked twice. */
export type Standing = 'NICE' | 'NAUGHTY';

export interface Child {
  readonly id: number;
  readonly name: string;
  readonly city: string;
  readonly standing: Standing;
}
