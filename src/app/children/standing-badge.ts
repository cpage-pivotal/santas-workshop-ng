import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { Standing } from './child';

/** A child's standing, as a chip: nice in the tertiary colour, naughty in the error colour. */
@Component({
  selector: 'app-standing-badge',
  imports: [MatChipsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<mat-chip [class]="standing().toLowerCase()">{{ label() }}</mat-chip>`,
  styles: `
    .nice {
      --mat-chip-elevated-container-color: var(--mat-sys-tertiary-container);
      --mat-chip-label-text-color: var(--mat-sys-on-tertiary-container);
    }

    .naughty {
      --mat-chip-elevated-container-color: var(--mat-sys-error-container);
      --mat-chip-label-text-color: var(--mat-sys-on-error-container);
    }
  `,
})
export class StandingBadge {
  readonly standing = input.required<Standing>();
  protected readonly label = computed(() => (this.standing() === 'NICE' ? 'Nice' : 'Naughty'));
}
