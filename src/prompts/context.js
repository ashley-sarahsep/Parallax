/**
 * Context serializers — turn the stored product and prospect records into clean
 * text blocks for prompts.
 *
 * Two jobs, shared across every generation type (so the product's context reads
 * the same whether it's feeding an prospect brief or a one-pager):
 *   - productContextBlock() → goes in the SYSTEM prompt (stable across prospects)
 *   - prospectContextBlock() → goes in the USER prompt (specific per generation)
 *
 * We omit empty fields rather than emit blank labels, and we fold accepted
 * research in with the prospect's own context — because to the rep and the
 * model, it's all just "what we know about this prospect's world."
 */

const has = (v) => (Array.isArray(v) ? v.length > 0 : String(v ?? '').trim() !== '');

// Cap on writing-sample text sent per generation, to keep "My tone" from
// ballooning token cost. Enough to establish voice without shipping whole docs.
const TONE_SAMPLE_CHAR_CAP = 6000;

/**
 * Render the tone directive for the system prompt. For the preset tones this is
 * a one-liner; for "My tone" it becomes a voice block carrying the rep's own
 * guidance and (capped) writing samples, with strict rules: emulate HOW they
 * write, never copy content, never let style override honesty.
 */
function toneBlock(product) {
  if (product.tone === 'my-tone') {
    const guide = product.toneGuide || {};
    const instructions = String(guide.instructions || '').trim();
    const samples = (guide.samples || [])
      .map((s) => String(s.content || '').trim())
      .filter(Boolean);

    // If "My tone" is selected but nothing was provided, fall back gracefully.
    if (!instructions && !samples.length) {
      return "PREFERRED TONE: the rep's own voice (no guidance provided yet — write naturally and plainly).";
    }

    let sampleText = samples.join('\n\n---\n\n');
    let truncated = false;
    if (sampleText.length > TONE_SAMPLE_CHAR_CAP) {
      sampleText = sampleText.slice(0, TONE_SAMPLE_CHAR_CAP);
      truncated = true;
    }

    const parts = [
      "VOICE — WRITE IN THE REP'S OWN VOICE:",
      "Write these outputs in the rep's personal voice. Match their cadence, vocabulary, sentence length, and level of formality. Emulate HOW they write, not WHAT they wrote — never reuse phrases or content from the samples verbatim, and never invent facts to fit the style. If matching the voice would ever require overstating or being less honest, stay honest; voice never overrides the specificity and honesty principles above.",
    ];
    if (instructions) parts.push(`Their guidance on their voice:\n${instructions}`);
    if (sampleText) {
      parts.push(
        `Writing samples to emulate (style only${truncated ? '; truncated' : ''}):\n"""\n${sampleText}\n"""`,
      );
    }
    return parts.join('\n\n');
  }

  return has(product.tone) ? `PREFERRED TONE: ${product.tone}` : null;
}

/** A "Label: value" line, or nothing if the value is empty. */
function line(label, value) {
  return has(value) ? `${label}: ${value}` : null;
}

/** Join truthy lines with newlines. */
function block(lines) {
  return lines.filter(Boolean).join('\n');
}

export function productContextBlock(product) {
  if (!product) {
    return 'No product context has been set up yet. Where product specifics would make this sharper, say so plainly rather than inventing capabilities.';
  }

  const sections = [];

  if (has(product.name)) sections.push(`PRODUCT: ${product.name}`);
  const tone = toneBlock(product);
  if (tone) sections.push(tone);

  if (has(product.valueProps)) {
    sections.push(
      'VALUE PROPOSITIONS:\n' +
        product.valueProps
          .map((v) => `- ${v.title}${v.description ? ` — ${v.description}` : ''}`)
          .join('\n'),
    );
  }

  if (has(product.features)) {
    sections.push(
      'FEATURES & BENEFITS:\n' +
        product.features
          .map(
            (f) =>
              `- ${f.name}${f.benefit ? ` → ${f.benefit}` : ''}${
                f.category ? ` (${f.category})` : ''
              }`,
          )
          .join('\n'),
    );
  }

  if (has(product.differentiators)) {
    sections.push(
      'DIFFERENTIATORS:\n' +
        product.differentiators
          .map(
            (d) =>
              `- vs ${d.vs}: ${d.advantage}${d.detail ? ` — ${d.detail}` : ''}`,
          )
          .join('\n'),
    );
  }

  if (has(product.objections)) {
    sections.push(
      'OBJECTIONS & HONEST RESPONSES:\n' +
        product.objections
          .map((o) => `- "${o.objection}" → ${o.response}`)
          .join('\n'),
    );
  }

  if (has(product.caseStudies)) {
    sections.push(
      'CASE STUDIES / PROOF POINTS:\n' +
        product.caseStudies
          .map(
            (c) =>
              `- ${[c.industry, c.companySize].filter(Boolean).join(', ')}: ${c.outcome}${
                c.detail ? ` — ${c.detail}` : ''
              }`,
          )
          .join('\n'),
    );
  }

  if (has(product.limitations)) {
    sections.push(
      'LIMITATIONS (do not overpromise past these):\n' +
        product.limitations.map((l) => `- ${l}`).join('\n'),
    );
  }

  return sections.join('\n\n');
}

export function prospectContextBlock(prospect) {
  const sections = [];

  sections.push(
    block([
      line('COMPANY', prospect.companyName),
      line('WEBSITE', prospect.website),
      line('INDUSTRY', prospect.industry),
      line('VERTICAL', prospect.industryDetail),
      line('COMPANY SIZE', prospect.companySize),
      line('CONTACT', [prospect.contactName, prospect.contactRole].filter(Boolean).join(', ')),
      line('FUNCTIONAL AREA', prospect.contactFunctionalArea),
    ]),
  );

  sections.push(
    block([
      line('TRIGGER EVENT', prospect.triggerEvent),
      line('WHAT SUCCESS LOOKS LIKE', prospect.successCriteria),
      line('TIMELINE', prospect.timeline),
      line('URGENCY', prospect.urgency),
    ]),
  );

  if (has(prospect.currentTools)) {
    sections.push('CURRENT TOOLS & PROCESSES:\n' + prospect.currentTools.map((t) => `- ${t}`).join('\n'));
  }

  if (has(prospect.painPoints)) {
    sections.push(
      'PAIN POINTS (in their words where possible):\n' +
        prospect.painPoints
          .map((p) => `- ${p.description}${p.priority ? ` [${p.priority} priority]` : ''}`)
          .join('\n'),
    );
  }

  if (has(prospect.stakeholders)) {
    sections.push(
      'STAKEHOLDERS:\n' +
        prospect.stakeholders
          .map(
            (s) =>
              `- ${[s.name, s.role].filter(Boolean).join(', ')}${
                s.concerns ? ` — cares about: ${s.concerns}` : ''
              }`,
          )
          .join('\n'),
    );
  }

  if (has(prospect.competitors)) {
    sections.push(
      'COMPETITIVE ALTERNATIVES:\n' +
        prospect.competitors
          .map((c) => `- ${c.name}${c.notes ? ` — ${c.notes}` : ''}`)
          .join('\n'),
    );
  }

  // Accepted research findings — folded in as part of what we know.
  const research = Object.values(prospect.researchAccepted || {});
  if (research.length) {
    sections.push(
      'RESEARCH (rep-reviewed and accepted; mark anything you lean on as an assumption if it is inferred):\n' +
        research
          .map(
            (r) =>
              `- [${r.confidence === 'confirmed' ? 'confirmed' : 'inferred'}] ${r.title}: ${r.summary}`,
          )
          .join('\n'),
    );
  }

  if (has(prospect.freeformNotes)) {
    sections.push(`REP'S FREEFORM NOTES:\n${prospect.freeformNotes}`);
  }

  return sections.filter(Boolean).join('\n\n');
}
