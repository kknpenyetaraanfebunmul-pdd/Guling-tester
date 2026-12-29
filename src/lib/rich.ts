// Teks berformat: hanya tag sederhana yang diizinkan, semua atribut dibuang (kecuali href yang aman).
const ALLOWED = new Set(['P', 'BR', 'B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE', 'H3', 'UL', 'OL', 'LI', 'BLOCKQUOTE', 'A', 'DIV']);
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function toHtml(value: string): string {
  if (!value) return '';
  if (!/<\/?(p|br|b|strong|i|em|u|s|strike|h3|ul|ol|li|blockquote|a|div)\b/i.test(value))
    return value.split(/\n\s*\n/).map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
  const doc = new DOMParser().parseFromString(value, 'text/html');
  const clean = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return esc(node.textContent || '');
    if (!(node instanceof Element)) return '';
    if (['SCRIPT', 'STYLE', 'IFRAME'].includes(node.tagName)) return '';
    const inner = Array.from(node.childNodes).map(clean).join('');
    if (!ALLOWED.has(node.tagName)) return inner;
    const tag = node.tagName.toLowerCase();
    if (tag === 'br') return '<br>';
    if (tag === 'a') {
      const href = node.getAttribute('href') || '';
      return /^(https?:\/\/|mailto:|\/)/i.test(href) ? `<a href="${esc(href).replace(/"/g, '&quot;')}" target="_blank" rel="noreferrer">${inner}</a>` : inner;
    }
    return `<${tag}>${inner}</${tag}>`;
  };
  return Array.from(doc.body.childNodes).map(clean).join('');
}

// Versi teks polos untuk ringkasan kartu dan hitungan karakter.
export function toPlain(value: string): string {
  const doc = new DOMParser().parseFromString(toHtml(value).replace(/<\/(p|h3|li|blockquote|div)>|<br>/g, '$& '), 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
}
