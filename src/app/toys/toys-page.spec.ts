import { TestBed } from '@angular/core/testing';
import { rowTexts } from '../testing/cells';
import { ToysPage } from './toys-page';

describe('ToysPage', () => {
  it('shows the stock, and says when a toy is out of it', async () => {
    const fixture = TestBed.createComponent(ToysPage);
    await fixture.whenStable();

    const rows = rowTexts(fixture.nativeElement as HTMLElement);
    expect(rows).toHaveLength(10);
    expect(rows).toContain('Rocking horse Classic 12');
    expect(rows).toContain('Chemistry set Science Out of stock');
  });
});
