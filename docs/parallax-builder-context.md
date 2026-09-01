# Parallax — Builder Context

## Who Is Building This and Why It Matters

This document gives implementation context that shapes how Parallax should be built. It's not a biography — it's the background that should inform judgment calls on the hundreds of decisions the spec doesn't explicitly cover.

---

## The Builder

Ashley Sepers is an operations and enablement professional with a philosophy degree in hermeneutics (the study of how people interpret and understand information) and social work training (adult learning principles, behaviour change, understanding how people navigate systems). She spent seven years at Network Ninja (MainEvent), a field marketing SaaS company serving Fortune 500 CPG brands, where she held progressive roles culminating in Head of Client Enablement & AI Adoption.

Her most recent work — and the direct ancestor of Parallax — was building the entire AI adoption infrastructure for Network Ninja's AI agent product from scratch: no precedent, no template, no team. She designed a 5-phase onboarding methodology, created training curricula calibrated to four proficiency levels (everyday users, power users, executives, internal account managers), built a manual hallucination testing framework, developed 75+ tested prompt templates, and onboarded enterprise clients to an AI product that analysed millions of field marketing events using natural language.

She also built a portfolio site (stepinto-ashleysoffice.com — a point-and-click adventure game, concept to deployment in 4 days using Claude Code) and the Job Alert Scorer (an open-source Python tool using the Anthropic API that reads job alert emails, scores postings against her profile, and outputs ranked fit analysis). She directed both projects through Claude Code using a proper GitHub branching workflow (Acceptance/Staging/Production).

**Why this matters for building Parallax:** Ashley isn't a developer — she's a product thinker who directs AI coding tools. The codebase needs to be clean, well-commented, and maintainable by someone working through Claude Code, not a raw IDE. She understands technical concepts and can read code, but she builds by describing what she wants and iterating on the output.

---

## The Philosophy Behind the Product

Parallax isn't just a sales tool Ashley thought would be useful. It's a direct expression of how she thinks about technology, people, and the gap between them. Understanding this philosophy will produce better implementation decisions than just following the spec mechanically.

### Hermeneutics as operating method

Hermeneutics — specifically Gadamer's concept of the "fusion of horizons" — is the intellectual framework behind everything Ashley builds. The core idea: understanding happens when two different perspectives (horizons) meet and create shared meaning. Neither perspective is abandoned; they fuse into something new.

This is literally what Parallax does. The rep has one horizon (deep product knowledge). The prospect has another (deep knowledge of their own world). The tool creates the conditions for those horizons to fuse — helping the rep see through the prospect's eyes, and helping the prospect see through the lens of the transformed state.

**Implementation implications:**
- The prompts should never flatten the prospect's perspective into the product's categories. "Your team will benefit from our workflow automation" is the product's horizon imposed on the prospect. "The report your analyst spends Thursday afternoon building will generate itself overnight" is the fusion — the product's capability described in the prospect's experiential terms.
- The research enrichment layer exists because the rep needs to genuinely understand the prospect's horizon, not just collect data points about them. The findings should read like briefings that build empathy, not data dumps that fill fields.
- The "flag your assumptions" prompt instruction isn't just about accuracy — it's about intellectual honesty. If the tool doesn't have enough of the prospect's horizon to fuse with the product's, it should say so rather than fabricating a false fusion.

### AI adoption philosophy: "for who, for what, and why"

Ashley's core critique of how companies deploy AI: they do it backwards. They start with the tool and work backwards to the people, when they should start with the people and work forward to the tool. They throw AI at overwhelmed workers without understanding what those workers actually need help with day to day. They invest without researching. And then they put the burden of figuring it out on the people already swamped — people also being told, implicitly, that this tool might make them redundant. That's not adoption. That's abandonment with a subscription fee.

Her alternative framework asks three questions: **For who** (which actual humans will use this), **for what** (what specific patterned, repetitive work will it handle), and **why** (what do those humans get to do instead — what potential is buried under the monotonous work that AI can free them from).

**Implementation implications:**
- Parallax should embody this philosophy in how it treats the rep. The tool isn't replacing the rep's judgment — it's handling the patterned work (researching industries, drafting first versions of narratives, identifying context gaps) so the rep can focus on what humans do better: reading rooms, building relationships, catching unstated concerns, exercising emotional intelligence.
- The UI should never suggest that the AI's output is final or authoritative. Every generated output is a draft. The rep's edits, additions, and overrides are where the real value lives. The tool provides the foundation; the rep provides the insight.
- The "productivity trap" anti-pattern in the spec exists because of this philosophy. If reps start using Parallax to fire off generic content faster instead of thinking more deeply about their prospects, the tool has failed — even if usage metrics look good.

### Building for the person who inherits the work

Ashley's consistent operating pattern: she builds systems designed to survive her departure. Documentation, clear naming, logical structure — not because someone told her to, but because she's seen what happens when systems are built around one person's undocumented knowledge.

**Implementation implications:**
- The codebase should be well-organised with clear file naming, consistent patterns, and comments explaining *why* things are structured the way they are, not just what they do.
- The prompt templates should be readable by a non-developer — someone should be able to open `prompts/prospect brief.js` and understand the reasoning behind each instruction without needing to understand the surrounding code.
- The data model should be self-documenting — field names that make sense without a schema guide.

---

## Quality Standards

Ashley has a specific quality instinct shaped by her father (a Dutch immigrant house painter who painted behind radiators — finished the parts nobody would inspect). This manifests as:

- **The unseen quality principle:** The parts of the app users don't directly see (error handling, edge cases, loading states, empty states) should be handled with the same care as the primary flows. A blank screen when there are no prospects yet is a missed opportunity to guide the user. An error message that says "something went wrong" is lazy.
- **Honest over polished:** If the AI doesn't have enough context to generate a useful prospect brief, the tool should say that clearly rather than producing something generic. A short, honest output that flags its limitations is better than a long, confident one that's mostly fabricated.
- **Test like a sceptic:** Ashley built a manual hallucination testing framework at Network Ninja. She doesn't trust AI outputs by default — she verifies. The product should make it easy for reps to develop the same instinct: make the source of each claim visible, make assumptions flagged, make editing feel natural rather than optional.

---

## Design Sensibility

Ashley has explicitly noted that most LLM-generated UIs look the same and she doesn't want that. She values:

- **Craft over polish:** Something that feels intentionally designed, not templated. A distinctive personality, not a generic "modern SaaS" aesthetic.
- **Simplicity that respects intelligence:** The UI should trust the user to figure things out. Don't over-explain, don't add tooltips to everything, don't build wizards where a clean form will do.
- **Reading comfort:** The primary output is long-form narrative text. Typography, line height, content width, and visual breathing room matter more than widget density or dashboard metrics.
- **Warmth without softness:** The tool should feel approachable and human, but not cute or informal. Think "well-designed workspace" not "friendly app."

---

## Technical Context

- Ashley works through Claude Code using a GitHub branching workflow: **Acceptance** (development) → **Staging** (testing) → **Production** (deployment).
- She can read code, understands technical concepts, and can describe what she wants with precision — but she builds by directing AI coding tools, not writing raw code.
- She uses Claude daily as a thinking partner and is deeply familiar with prompt engineering, LLM capabilities, and AI limitations.
- Previous projects: portfolio site (React, deployed via GitHub Pages), Job Alert Scorer (Python, Anthropic API), various document automation workflows.
- She has strong opinions about code quality and will push back on implementations that feel hacky or fragile.

---

## Voice and Communication

If any user-facing copy is needed in the app (onboarding text, empty states, error messages, placeholder text in forms), it should match Ashley's voice:

- Direct, not corporate. "What does your product actually do for customers?" not "Please enter your product's value proposition."
- Dry humour where appropriate but never forced. A loading state can have personality; an error message should be clear first, clever second.
- No buzzwords. "Build" not "leverage." "Understand" not "unlock insights." "Help" not "empower."
- Trusts the user. Don't over-explain. Don't add "learn more" links to obvious concepts. Don't treat the rep like they've never used software before.

---

## What Success Feels Like

When this product is working — really working — a sales rep opens it before a discovery call and walks away understanding their prospect's world in a way they wouldn't have otherwise. They read the prospect brief and have a moment of "oh, right — that's what it feels like from their side." They send a follow-up one-pager and the prospect responds "this is exactly what I was trying to explain to my team."

The tool doesn't make reps lazier. It makes them more empathetic. That's the north star for every implementation decision.
