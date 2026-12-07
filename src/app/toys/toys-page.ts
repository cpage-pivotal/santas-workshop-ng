import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { ToyCatalog } from './toy-catalog';

@Component({
  selector: 'app-toys-page',
  imports: [MatTableModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './toys-page.html',
  styleUrl: './toys-page.scss',
})
export class ToysPage {
  protected readonly toys = inject(ToyCatalog).all;
  protected readonly columns = ['name', 'category', 'stock'];
}
