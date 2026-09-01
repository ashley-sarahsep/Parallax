/**
 * htmlToText — flatten stored output HTML back to readable plain text, so a
 * generated prospect brief can be fed into a later prompt (talking points,
 * one-pager) as context. Block elements become line breaks; tags are dropped.
 * Browser-only (uses the DOM), which is fine — all generation happens client-side.
 */
export function htmlToText(html) {
  if (!html) return '';
  const el = document.createElement('div');
  el.innerHTML = html;
  // innerText respects block-level line breaks; textContent is the fallback.
  return (el.innerText || el.textContent || '').trim();
}
