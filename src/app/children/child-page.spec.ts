import { ComponentRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { rowTexts } from '../testing/cells';
import { ChildPage } from './child-page';

describe('ChildPage', () => {
  async function render(id: string) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ChildPage);
    (fixture.componentRef as ComponentRef<ChildPage>).setInput('id', id);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it("shows a child and their wishlist, with each wish's status", async () => {
    const page = await render('1');

    expect(page.querySelector('h1')?.textContent).toBe('Ada Lovelace');
    expect(page.textContent).toContain('London');
    expect(rowTexts(page)).toEqual(['Telescope Science Requested', 'Robot kit Electronics Packed']);
  });

  it('says so when a child is not on the list', async () => {
    const page = await render('99');

    expect(page.querySelector('h1')?.textContent).toBe('Not on the list');
    expect(page.querySelector('table')).toBeNull();
  });
});
