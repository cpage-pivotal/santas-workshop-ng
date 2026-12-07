/** The text of each row's cells, joined by a space: what a person reads across a table. */
export function rowTexts(root: HTMLElement, rowSelector = 'tr[mat-row]'): string[] {
  return Array.from(root.querySelectorAll(rowSelector)).map((row) =>
    Array.from(row.querySelectorAll('td'))
      .map((cell) => cell.textContent?.replace(/\s+/g, ' ').trim())
      .join(' '),
  );
}
