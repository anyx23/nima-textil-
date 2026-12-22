// Liste de produits « à ajouter au devis », gardée dans le navigateur (localStorage).
const KEY = 'nimatextil-devis';

export interface QuoteItem {
  slug: string;
  name: string;
}

export function getQuoteList(): QuoteItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function save(list: QuoteItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* stockage indisponible (navigation privée) : on ignore */
  }
  refreshQuoteCount();
}

export function addToQuote(item: QuoteItem) {
  const list = getQuoteList();
  if (!list.some((i) => i.slug === item.slug)) list.push(item);
  save(list);
}

export function removeFromQuote(slug: string) {
  save(getQuoteList().filter((i) => i.slug !== slug));
}

export function clearQuote() {
  save([]);
}

export function isInQuote(slug: string) {
  return getQuoteList().some((i) => i.slug === slug);
}

export function refreshQuoteCount() {
  const n = getQuoteList().length;
  document.querySelectorAll<HTMLElement>('[data-quote-count]').forEach((el) => {
    el.textContent = String(n);
    el.hidden = n === 0;
  });
}
