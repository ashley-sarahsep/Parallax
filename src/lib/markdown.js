/**
 * Markdown → HTML for generated outputs. The model returns Markdown (## section
 * headings, paragraphs, the occasional list); the reading view and the TipTap
 * editor both want HTML. A light sanitize pass strips anything executable before
 * we render model output into the page.
 */
import { marked } from 'marked';

marked.setOptions({ gfm: true, breaks: false });

// Minimal sanitizer: drop script/style/iframe blocks and inline event handlers.
// Generated content comes from the rep's own key, but rendering model output as
// HTML still warrants a guard.
function sanitize(html) {
  return html
    .replace(/<\/?(script|style|iframe|object|embed)[^>]*>/gi, '')
    .replace(/\son\w+\s*=\s*"[^"]*"/gi, '')
    .replace(/\son\w+\s*=\s*'[^']*'/gi, '')
    .replace(/javascript:/gi, '');
}

export function mdToHtml(md) {
  return sanitize(marked.parse(md || ''));
}
