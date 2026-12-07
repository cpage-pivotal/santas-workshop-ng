import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { ChildService } from '../children/child-service';
import { ToyCatalog } from '../toys/toy-catalog';
import { Wishlists } from '../wishes/wishlists';
import { WorkshopSummary } from './workshop-summary';

@Component({
  selector: 'app-home-page',
  imports: [MatCardModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  private readonly children = inject(ChildService);
  private readonly toys = inject(ToyCatalog);
  private readonly wishlists = inject(Wishlists);

  protected readonly summary = computed<WorkshopSummary>(() => ({
    nice: this.children.count('NICE'),
    naughty: this.children.count('NAUGHTY'),
    toys: this.toys.count(),
    wishes: this.wishlists.count(),
  }));
}
