/**
 * Prompt for extracting structured product context from an uploaded document.
 *
 * This is a parsing task, not a generation task — the model's job is to pull
 * what's actually in the document into Envision's product shape, and to leave
 * fields empty rather than invent them. Honesty over completeness (builder
 * context — Quality Standards): a thin-but-true extraction the rep can build on
 * beats a padded one they have to fact-check.
 *
 * Readable by a non-developer: the reasoning behind each instruction is on the
 * page, not buried in code.
 */
export function buildProductExtractionPrompt() {
  return `You are helping a B2B sales rep set up Envision, a tool that describes a product's value in a prospect's own terms. The rep has uploaded a product document (a one-pager, deck, website copy, or sales sheet). Pull the concrete product information out of it and structure it.

Return ONLY a JSON object — no prose before or after, no markdown fences — with exactly this shape:

{
  "name": "",                // the product's name, if stated
  "valueProps": [            // the real, concrete things it does for customers — not taglines
    { "title": "", "description": "" }
  ],
  "features": [              // what it does, and what that means for the user
    { "name": "", "benefit": "", "category": "" }
  ],
  "differentiators": [       // where it beats alternatives, honestly
    { "vs": "", "advantage": "", "detail": "" }
  ],
  "objections": [            // objections a buyer might raise, with genuine answers
    { "objection": "", "response": "" }
  ],
  "caseStudies": [           // real proof points tied to a customer type
    { "industry": "", "companySize": "", "outcome": "", "detail": "" }
  ],
  "limitations": [ "" ]      // what it doesn't do or does less well
}

Rules:
- Use ONLY what the document supports. If a section isn't present, return an empty array for it. Do not invent value props, differentiators, or case studies.
- Prefer concrete over abstract. "Reduces manual reconciliation for ops teams" over "accelerates transformation."
- For objections and limitations, capture anything the document is honest about; if none appear, leave them empty rather than guessing.
- Keep each field tight — a phrase or a sentence or two, not a paragraph.

Return the JSON object only.`;
}
