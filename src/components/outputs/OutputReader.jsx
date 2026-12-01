/**
 * OutputReader — the read-view renderer for generated outputs.
 *
 * The edit view stays on TipTap (it edits raw HTML); this is the *reading*
 * surface, and it does three things a plain HTML dump can't:
 *   1. Applies visual enhancement (fit meters, inferred flags, PICTURE THIS
 *      cards, styled tables) via enhanceOutputHtml + .prose-reading CSS.
 *   2. Splits the document into collapsible sections so a rep can skim headers
 *      and open only what matters — the skim-first / "I read headers first"
 *      learner. Default open/closed follows the rep's learning-style density.
 *   3. Pins any lead-in summary (a TL;DR before the first section) to the top.
 *
 * It renders nothing new into the content and removes nothing — it's a lens over
 * the same stored HTML. If the content has no "## " sections it falls back to a
 * single enhanced block, so non-brief outputs still render cleanly.
 */
import { useId, useMemo, useState } from 'react';
import { enhanceOutputHtml } from '../../lib/outputEnhance';

/** Parse enhanced HTML into { intro, sections[] } using the DOM. */
function splitSections(enhancedHtml) {
  if (typeof window === 'undefined' || typeof window.DOMParser === 'undefined') {
    return { intro: enhancedHtml, sections: [] };
  }
  const doc = new DOMParser().parseFromString(`<body>${enhancedHtml}</body>`, 'text/html');
  const nodes = Array.from(doc.body.childNodes);

  const intro = document.createElement('div');
  const sections = [];
  let current = null;

  for (const node of nodes) {
    if (node.nodeType === 1 && node.tagName === 'H2') {
      current = { title: node.textContent.trim(), body: document.createElement('div') };
      sections.push(current);
    } else if (current) {
      current.body.appendChild(node.cloneNode(true));
    } else {
      intro.appendChild(node.cloneNode(true));
    }
  }

  return {
    intro: intro.innerHTML.trim(),
    sections: sections.map((s) => ({ title: s.title, html: s.body.innerHTML.trim() })),
  };
}

/**
 * "Lead with the bottom line": when the rep prefers a summary-first layout, lift
 * a leading "Bottom line:" paragraph out of the first section and pin it to the
 * top as a TL;DR band. Honest — it only moves content that's already there, and
 * returns null when there's no such paragraph (so non-brief outputs are left
 * alone).
 */
function liftBottomLine(sectionHtml) {
  if (typeof window === 'undefined' || typeof window.DOMParser === 'undefined') return null;
  const doc = new DOMParser().parseFromString(`<body>${sectionHtml}</body>`, 'text/html');
  const lead = Array.from(doc.body.children).find(
    (el) => el.tagName === 'P' && /^\s*bottom line\b/i.test(el.textContent || ''),
  );
  if (!lead) return null;
  const leadHtml = lead.outerHTML;
  lead.remove();
  return { lead: leadHtml, rest: doc.body.innerHTML.trim() };
}

const isAtAGlance = (title) => /at a glance|snapshot|bottom line|tl;?dr/i.test(title);

function Section({ section, open, onToggle, index }) {
  const bodyId = `${useId()}-body`;
  const glance = isAtAGlance(section.title);
  return (
    <section className={`reader-section${glance ? ' reader-section--glance' : ''}`}>
      <button
        type="button"
        className="reader-section-head"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={onToggle}
      >
        <span className={`reader-chev${open ? ' is-open' : ''}`} aria-hidden="true">
          ›
        </span>
        <h2>{section.title}</h2>
      </button>
      {open && (
        <div
          id={bodyId}
          className="reader-section-body"
          dangerouslySetInnerHTML={{ __html: section.html }}
        />
      )}
    </section>
  );
}

export default function OutputReader({ html, density, summaryFirst = false }) {
  const { tldr, sections } = useMemo(() => {
    const parsed = splitSections(enhanceOutputHtml(html));
    let lead = parsed.intro;
    let secs = parsed.sections;
    // Summary-first: pin a "Bottom line:" paragraph to the top (only if there
    // isn't already a pre-heading intro to pin).
    if (summaryFirst && !lead && secs.length) {
      const lifted = liftBottomLine(secs[0].html);
      if (lifted) {
        lead = lifted.lead;
        secs = [{ ...secs[0], html: lifted.rest }, ...secs.slice(1)];
      }
    }
    return { tldr: lead, sections: secs };
  }, [html, summaryFirst]);

  // Density drives the default: concise readers get everything but the first
  // (and any at-a-glance) section collapsed; everyone else gets it all open.
  const defaultOpen = useMemo(() => {
    const set = {};
    sections.forEach((s, i) => {
      set[i] = density === 'concise' ? i === 0 || isAtAGlance(s.title) : true;
    });
    return set;
  }, [sections, density]);

  const [openMap, setOpenMap] = useState(defaultOpen);

  // Re-sync when the content (and thus default) changes.
  const sig = sections.map((s) => s.title).join('|') + ':' + density;
  const [lastSig, setLastSig] = useState(sig);
  if (sig !== lastSig) {
    setLastSig(sig);
    setOpenMap(defaultOpen);
  }

  // No sections → render the whole thing as one enhanced block (talking points,
  // script, short outputs that don't use ## headers).
  if (!sections.length) {
    return (
      <div
        className="prose-reading max-w-none"
        dangerouslySetInnerHTML={{ __html: enhanceOutputHtml(html) }}
      />
    );
  }

  const allOpen = sections.every((_, i) => openMap[i]);
  const toggleAll = () => {
    const next = {};
    sections.forEach((_, i) => {
      next[i] = !allOpen;
    });
    setOpenMap(next);
  };

  return (
    <div className="prose-reading max-w-none output-reader">
      {tldr && (
        <div className="reader-tldr" dangerouslySetInnerHTML={{ __html: tldr }} />
      )}

      <div className="reader-toolbar">
        <button type="button" className="reader-toolbar-btn" onClick={toggleAll}>
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>

      {sections.map((section, i) => (
        <Section
          key={i}
          section={section}
          index={i}
          open={!!openMap[i]}
          onToggle={() => setOpenMap((m) => ({ ...m, [i]: !m[i] }))}
        />
      ))}
    </div>
  );
}
