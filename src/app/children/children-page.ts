import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { ChildService } from './child-service';
import { StandingBadge } from './standing-badge';

@Component({
  selector: 'app-children-page',
  imports: [MatTableModule, RouterLink, StandingBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './children-page.html',
})
export class ChildrenPage {
  protected readonly children = inject(ChildService).all;
  protected readonly columns = ['name', 'city', 'standing'];
}
