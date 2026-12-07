import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ChildrenPage } from './children-page';

describe('ChildrenPage', () => {
  it('lists the children with their city and standing, each linking to their page', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ChildrenPage);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    const rows = Array.from(page.querySelectorAll('tr[mat-row]'));
    expect(rows).toHaveLength(8);
    expect(rows[0].textContent).toContain('Ada Lovelace');
    expect(rows[0].textContent).toContain('London');
    expect(rows[0].textContent).toContain('Nice');
    expect(rows[0].querySelector('a')?.getAttribute('href')).toBe('/children/1');
    expect(page.textContent).toContain('Naughty');
  });
});
