import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomePage } from './home-page';

describe('HomePage', () => {
  it("shows the workshop's numbers", async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();

    const tiles = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('.tile')).map(
      (tile) => `${tile.querySelector('.figure')?.textContent} ${tile.querySelector('.label')?.textContent}`,
    );
    expect(tiles).toEqual(['6 nice', '2 naughty', '13 wishes', '10 toys in the catalog']);
  });
});
