import { RowData, CellData } from '../types';

export const parseClipboardData = (html: string, plainText: string): RowData[] => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const table = doc.querySelector('table');

  if (table) {
    // Parse HTML Table
    const rows = Array.from(table.querySelectorAll('tr'));
    return rows.map((row) => {
      const cells = Array.from(row.querySelectorAll('td, th')).map((cell) => {
        const anchor = cell.querySelector('a');
        let cellHtml = cell.innerHTML;
        let isLink = false;
        
        // Optimize: if it's just a simple link, clean it up
        if (anchor) {
          isLink = true;
          // Ensure target blank for external feel
          if (!anchor.hasAttribute('target')) {
             anchor.setAttribute('target', '_blank');
          }
          cellHtml = anchor.outerHTML; 
        } else {
          // Strip block tags if any, keep inline formatting
          cellHtml = cell.innerHTML.replace(/<div[^>]*>/g, '').replace(/<\/div>/g, '<br/>');
        }

        return {
          text: cell.textContent?.trim() || '',
          html: cellHtml.trim(),
          isLink
        };
      });
      return {
        id: crypto.randomUUID(),
        cells
      };
    }).filter(row => row.cells.length > 0 && row.cells.some(c => c.text));
  } else {
    // Fallback to plain text TSV parsing
    return parseTSV(plainText);
  }
};

export const parseTSV = (text: string): RowData[] => {
  return text.split(/\r?\n/).map((line) => {
    const cells = line.split('\t').map((val) => ({
      text: val.trim(),
      html: val.trim(), // In plain text, html is same as text
      isLink: false
    }));
    return {
      id: crypto.randomUUID(),
      cells
    };
  }).filter(row => row.cells.length > 0 && row.cells.some(c => c.text));
};