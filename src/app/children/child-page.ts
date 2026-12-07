import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { Wishlists } from '../wishes/wishlists';
import { ChildService } from './child-service';
import { StandingBadge } from './standing-badge';

@Component({
  selector: 'app-child-page',
  imports: [MatTableModule, RouterLink, StandingBadge, TitleCasePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './child-page.html',
  styleUrl: './child-page.scss',
})
export class ChildPage {
  private readonly children = inject(ChildService);
  private readonly wishlists = inject(Wishlists);

  /** The route's `:id`. */
  readonly id = input.required<string>();

  protected readonly child = computed(() => this.children.find(Number(this.id())));
  protected readonly wishlist = computed(() => this.wishlists.of(Number(this.id())));
  protected readonly columns = ['toy', 'category', 'status'];
}
