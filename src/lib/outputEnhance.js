/**
 * outputEnhance — read-view-only visual enrichment of generated output HTML.
 *
 * The model returns Markdown; mdToHtml() renders it to plain HTML that is stored
 * and edited as-is. This module layers *visual* affordances on top of that HTML
 * for the reading view ONLY — it is never stored and never fed to the editor, so
 * the source of truth stays clean Markdown/HTML and the enhancements can change
 * freely without migrating data.
 *
 * These serve the "visual learner" side of the audience: the same brief that
 * reads as prose for one rep shows fit as a colored meter, flags inferred claims
 * visually, and sets the signature PICTURE THIS moment apart as a card. They are
 * presentation only — they add nothing to the content and drop nothing from it.
 *
 * Pure string transforms (no DOM), so they're trivially testable and run the
 * same in the browser and in Node.
 */

/** Classify a free-text FIT value into a severity bucket for the chip color. */
export function classifyFit(text) {
  const t = String(text || '').toLowerCase();
  if (/\b(strong|excellent|great|clear fit|solid)\b/.test(t)) return 'strong';
  if (/\b(weak|poor|no fit|not a fit|mismatch|wrong fit|bad fit)\b/.test(t)) return 'weak';
  if (/\b(challenge|rollout|friction|caveat|hurdle|depends|risk)\b/.test(t)) return 'challenge';
  if (/\b(partial|moderate|some|mixed|limited)\b/.test(t)) return 'partial';
  return 'neutral';
}

const FIT_LABEL = {
  strong: 'Strong fit',
  partial: 'Partial fit',
  challenge: 'Rollout challenge',
  weak: 'Weak fit',
  neutral: 'Fit',
};

/**
 * Turn `<strong>FIT:</strong> strong — …` into a colored fit chip followed by
 * the rest of the assessment. Matches the label the brief prompt emits, with or
 * without the trailing colon, and leaves everything after the lead value intact.
 */
function enhanceFit(html) {
  return html.replace(
    /<strong>\s*FIT:?\s*<\/strong>\s*:?\s*([^<\n]*?)(\s*(?:—|–|-|\.|<|$))/gi,
    (match, value, tail) => {
      const level = classifyFit(value);
      const shown = value.trim() || FIT_LABEL[level];
      const chip = `<span class="fit-chip fit-${level}" data-fit="${level}"><span class="fit-dot" aria-hidden="true"></span>${shown}</span>`;
      // Keep a separating em dash as a dash; drop a lone opening tag re-added by replace.
      const sep = /—|–|-/.test(tail) ? ' — ' : tail.startsWith('<') ? tail : '';
      return `<span class="fit-line"><span class="fit-label">Fit</span>${chip}</span>${sep}`;
    },
  );
}

/**
 * Tag the PICTURE THIS blockquote so CSS can set it apart as the signature card
 * (an eyebrow + icon), without touching ordinary blockquotes.
 */
function enhancePictureThis(html) {
  return html.replace(/<blockquote>([\s\S]*?)<\/blockquote>/gi, (match, inner) => {
    if (/picture this/i.test(inner)) {
      // The CSS eyebrow now carries the "PICTURE THIS" label, so strip the
      // inline lead-in to avoid saying it twice. Handles "PICTURE THIS:" as a
      // bolded opener with or without a trailing colon/space.
      const trimmed = inner.replace(
        /^(\s*<p>\s*)<strong>\s*picture this:?\s*<\/strong>\s*:?\s*/i,
        '$1',
      );
      return `<blockquote class="picture-this">${trimmed}</blockquote>`;
    }
    return match;
  });
}

/**
 * Flag paragraphs and list items that are *entirely* inferred — the brief writes
 * inferred context in italics, so a block that is wholly italic is a hedge. We
 * mark only whole-block italics (not inline emphasis) so the signal stays honest
 * and sparse: a dotted rule + "inferred" tag, so a scanner sees epistemic status
 * at a glance.
 */
function enhanceInferred(html) {
  const wholeItalic = (openTag, tag) =>
    new RegExp(`<${tag}>\\s*<em>([\\s\\S]*?)<\\/em>\\s*<\\/${tag}>`, 'gi');
  return html
    .replace(wholeItalic('p', 'p'), '<p class="inferred"><em>$1</em></p>')
    .replace(wholeItalic('li', 'li'), '<li class="inferred"><em>$1</em></li>');
}

/**
 * Apply all read-view visual enhancements to output HTML. Order matters: fit
 * chips and inferred flags operate on the original tag shapes, so run them
 * before anything that rewrites wrappers.
 *
 * @param {string} html  stored output HTML (from mdToHtml or the editor)
 * @returns {string} enhanced HTML for the reading view only
 */
export function enhanceOutputHtml(html) {
  if (!html) return '';
  let out = html;
  out = enhanceFit(out);
  out = enhanceInferred(out);
  out = enhancePictureThis(out);
  return out;
}
