# Parallax — Product Specification & Statement of Work

## Document Purpose

This document is the foundational specification for **Parallax**, a sales enablement tool designed to help B2B sales reps bridge the gap between what their product does and how a specific prospect would experience it in their own world. It is written to serve as a complete handoff to a development environment (Claude Code or equivalent), capturing not just the *what* of the product but the *why* behind every design decision — because the quality of the implementation depends on understanding the reasoning, not just the requirements.

> **Amendments folded in during Phase 1 build (v5.1).** This revision adds the Sales Framework Integration feature (§4.7) and reconciles the spec with decisions made while building and testing Phase 1. Where an earlier passage conflicted with what was built, the built behavior wins and this document has been updated to match. The material changes:
> - **Output voice is now factual third-person, not second-person.** During testing the builder found the "your team / your Monday morning" address too presumptuous and too concrete. The prospect brief — and, subsequently, the demo talking points and the one-pager — are now written in a factual third-person register (a briefing, not a letter): narrative possibilities over firm promises, with inferred context explicitly hedged. The one exception: talking points may still quote natural lines the rep would *say aloud* to the prospect as dialogue. See §4.3, §4.4, §4.5, and §9.5.
> - **The prospect brief gained two sections** — "Questions worth asking" (discovery threads the picture suggests) and "Where the product connects" — and now separates confirmed context from inference. These inline questions are distinct from the standalone Discovery Discovery questions (§4.6), which remain the dedicated gap-analysis output.
> - **"My tone" output voice** — reps can supply written guidance plus writing samples and have outputs emulate their personal voice (style only, never at the cost of honesty). See §4.1 / output preferences and the `tone` / `toneGuide` fields in §9.3.
> - **Prospect `website` field** — an identity anchor so research can confirm it has the right company and refuse to blend same-named businesses. See §4.2, §9.3, and the research notes in §9.5.
> - **Welcome / Quick-start page** — a live checklist that orients new reps and checks itself off as the workspace fills in. See §9.4.
> - **Pipeline-status indicators + dashboard filter** — a color per pipeline stage on prospect cards and in the sidebar, with a stage filter on the dashboard. A lightweight Phase-1 slice of the tracking in §4.8.
> - **Research prefers concrete, sourced stats** and disambiguates same-named companies. See §4.2 and §9.5.
> - **Output Format Redesign (v5.2).** All outputs are now scannable *working documents*, not essays — headers that do real work, takeaway-first sections, bolded facts as a scanning layer, prominent action items, and the prospect brief's signature "PICTURE THIS" snippets as callouts. The prospect brief restructured into six scannable sections (At a glance / Their world right now / What we don't know yet / How it connects / Landmines & dynamics / If this works). New output: **Demo Script** (`type: 'script'`, route `/prospect/:id/script`) — the spoken form of the demo, generated *from* the talking points via a link on the talking-points page. The **one-pager was set back to prospect-facing** (what we heard → what changes → what stays the same → open questions → next steps), the deliberate exception to the rep-facing third-person voice. The name **Prospect Brief is kept** (the redesign's own §Output 1: "keep the name — it IS the product"), overriding that doc's later rename-to-Deal-Brief note.

---

## Part 1: The Problem & Philosophy

### Why Deals Stall

In B2B SaaS sales, the conventional wisdom is that deals are lost to objections — price, timing, competition, internal politics. But the deeper, quieter failure mode is something else entirely: **there's an empathy gap between both sides of the table, and nobody is bridging it.**

On the prospect's side, they can't imagine forward. They sit through a demo, hear the features, read the case studies, nod along — and then go back to their desk and can't articulate to their own team *what this would actually look like for them*. The internal champion can't champion because they don't have a mental model of the transformed state. They just have a memory of someone else's demo, described in someone else's vocabulary. Imagining a future state you've never experienced is genuinely hard, and most sales processes leave that cognitive work entirely to the prospect.

On the rep's side, they can't imagine backward. They're so steeped in the product's logic, its internal language, its assumed value, that they've lost the ability to see it from the outside. They demo features because features are how *they* think about the product. They skip over adoption anxiety because *to them* the product is obviously good — they can't reconstruct what it feels like to evaluate it for the first time, carrying all the risk, uncertainty, organizational politics, and switching costs that the prospect is silently weighing. The curse of expertise is real: the closer you are to the source, the more assumptions you make about how obvious the value should be to everyone else.

**These two failures compound each other.** The rep presents in their own frame because they've forgotten what the prospect's frame feels like. The prospect can't translate from the rep's frame because they don't have the reference points to do so. Both sides are acting in good faith, but they're talking past each other — one describing a product, the other trying to understand an experience.

This is an imagination and empathy problem, not an information problem. The rep has the product knowledge. The prospect has the context about their own world. But the translation between those two — the act of mapping one onto the other in a way that feels real and specific rather than generic and aspirational — requires someone to stand in the middle and look both directions at once.

Most sales enablement tooling addresses only the rep's side of this equation: better battlecards, better objection handling, better call coaching. These tools make the rep more fluent in the product's language, but they don't help the rep step *out of* the product's language and into the prospect's world. Parallax addresses the space between — the interpretive gap itself.

### The Hermeneutical Insight

At its core, this is a problem of interpretation and meaning-making that runs in both directions.

The prospect is actively trying to construct meaning from what they're being shown. They're asking themselves: *Does this map to my world? Can I see my team using this? Does this solve the problem as I experience it, or just as the vendor describes it?* When a rep shows a generic demo, the prospect has to do all this interpretive work themselves — translating from the vendor's language to their own, from the demo company's workflow to their actual workflow, from abstract value propositions to concrete daily experience.

But the rep is also trapped in an interpretive frame — the product's frame. They understand the product so deeply that they've internalized its assumptions. They think in features because the product is structured as features. They talk about "workflows" and "integrations" because that's the product's ontology. They've forgotten that the prospect doesn't think in these categories — the prospect thinks about their Monday morning, their team's frustration, the report their boss needs by Thursday, the last software migration that went badly. The rep needs to be pulled *out* of their expertise and into the prospect's lived experience before they can communicate effectively.

Parallax serves both translations simultaneously. For the rep, it forces a perspective shift — by requiring them to input and engage with the prospect's actual context (their industry pressures, their team dynamics, their specific pain points, their real workflows), and then showing them what the product looks like *from that vantage point*, it breaks the curse of expertise and helps the rep genuinely understand what it feels like to be on the other side of the conversation. For the prospect, it does the imaginative work they can't do alone — taking the abstract promise of the product and rendering it as a specific, credible narrative of their own transformed experience, in their language, about their world.

The prospect brief isn't just a document to send to the prospect. It's a mirror for the rep — showing them their own product through someone else's eyes — and a window for the prospect — showing them a future state they couldn't construct on their own. The tool's value is proportional to how well it serves both directions at once.

### What This Is Not

Parallax is **not** a content generator that spits out generic marketing copy with the prospect's company name mail-merged in. That's the failure mode we're explicitly designing against. The value of the tool is proportional to how *specific and situated* its outputs are — how much they reflect genuine understanding of the prospect's world rather than pattern-matching on their industry vertical.

Parallax is also **not** a replacement for the rep's judgment. Its outputs are starting points, not gospel. The rep knows things the tool doesn't — the prospect's body language on the last call, the political dynamics they hinted at, the unstated concern behind the stated objection. The tool provides a structured, grounded foundation; the rep builds on it with their own emotional intelligence and contextual awareness.

---

## Part 2: Product Vision

### One-Line Description

Parallax helps sales reps step into their prospect's shoes and show them what their world looks like with the product in it — bridging the empathy gap between product expertise and prospect reality.

### Core Value Loop

1. **Rep inputs context** about a prospect (structured fields + freeform notes from discovery) — this step itself is part of the value, because it requires the rep to think deliberately about the prospect's world rather than defaulting to their product-centric mental model
2. **Tool enriches context** by researching the prospect's industry, common pain points for companies of their size, competitive landscape, and relevant trends — deepening the rep's understanding of the world they're selling *into*, not just the product they're selling
3. **Tool generates a suite of outputs** — the Prospect Brief narrative, demo talking points, a follow-up one-pager, and discovery questions — all grounded in the intersection of product capabilities and prospect reality. These serve the rep (as a perspective-shifting mirror) and the prospect (as a concrete vision of their transformed state) simultaneously
4. **Rep refines and uses** these outputs throughout the sales cycle, adding new context as conversations progress — the act of editing and refining deepens the rep's empathy with the prospect's situation
5. **Tool tracks engagement metrics** so the rep (and their team) can measure what's working

### Design Principles

These principles should guide every implementation decision:

**1. Specificity Over Generality**
Every output should read as if it were written for exactly one prospect. If you could swap the company name and the output would still make sense, it's too generic. The prospect brief for a 50-person fintech startup should feel fundamentally different from one for a 2,000-person healthcare enterprise — not just in surface details, but in the *shape* of the narrative, the problems it centers, and the resolution it describes.

**2. Narrative Over Bullets**
The core Prospect Brief output is a *story*, not a feature-mapping matrix. Humans make decisions through narrative — we understand our own experience as a story unfolding over time, and we evaluate future states by mentally simulating them as stories. "Your team will save 4 hours per week" is a statistic. "On Monday morning, instead of spending the first two hours reconciling three spreadsheets before the team standup, your ops lead opens a single dashboard that's already pulled everything together — and the standup starts with decisions instead of data gathering" is a story someone can see themselves in.

**3. Honest, Not Aspirational**
The prospect brief should be credible, not utopian. If the product doesn't solve a particular pain point, the narrative shouldn't pretend it does. If the adoption path involves real friction (migration, training, workflow changes), the narrative should acknowledge that honestly and describe what the transition looks like, not just the end state. Prospects can smell overselling, and credibility is the foundation of the whole exercise. An prospect brief that says "here's what gets better, here's what stays the same, and here's what the transition actually involves" is more persuasive than one that promises everything changes overnight.

**4. The Rep Stays in the Loop**
Every output is editable, refinable, and overridable. The tool should make it easy for the rep to adjust tone, add context, remove sections, and reshape the narrative based on what they know that the tool doesn't. The UI should treat its outputs as *drafts*, not deliverables — with clear affordances for editing, annotating, and iterating.

**5. Context Compounds Over Time**
A prospect profile should get richer across interactions, not reset every time. The tool should accumulate context — notes from calls, new pain points discovered, stakeholder concerns that emerged, competitive threats that surfaced — and use that compounding context to make each successive output more specific and more useful. The prospect brief generated before the first call should be noticeably less specific than the one generated after the third.

**6. Nuance Is the Feature**
Sales are not binary. Prospects have mixed feelings, competing priorities, internal politics, and concerns they won't say out loud. The tool's outputs should reflect this complexity rather than flattening it. Demo talking points should include "if they raise X, here's how to address it" branches. The prospect brief should acknowledge tradeoffs. Discovery questions should surface the questions that get at the unstated concerns, not just confirm what's already known.

---

## Part 3: User Personas & Workflows

### Primary User: The B2B Sales Rep

**Who they are:** An account executive, sales development rep, or solutions consultant at a B2B SaaS company. They carry a quota, run discovery calls, deliver demos, and manage a pipeline of 15–40 active opportunities at any given time. They're smart but time-constrained — they know they should personalize every touchpoint, but they rarely have the time to do it well.

**What their day looks like without Parallax:**
- Before a discovery call: quickly scan the prospect's LinkedIn, website, maybe a recent press release. Wing the rest.
- After a discovery call: type up notes in the CRM, maybe draft a follow-up email recapping what they heard. The follow-up is generic because personalizing it would take 45 minutes they don't have.
- Before a demo: pull up the standard demo script. Maybe adjust two slides. Hope the prospect connects the dots between the generic demo and their specific situation.
- After a demo: send a templated follow-up with case studies from the prospect's industry. Hope something resonates.
- When the deal stalls: not sure why. The prospect seemed interested but went quiet. The rep doesn't have a framework for diagnosing where the imagination gap is.

**What their day looks like with Parallax:**
- Before a discovery call: input what they know (company, size, industry, role of the contact, what triggered the conversation). Parallax enriches this with industry research, common pain points, and relevant context. The rep walks into the call with better questions.
- After a discovery call: add notes from the call — pain points that came up, current tools, what matters most. Parallax generates a personalized follow-up that recaps the conversation in the prospect's own language and offers a first glimpse of the transformed state.
- Before a demo: Parallax generates demo talking points that walk through the product in the prospect's context, not the standard script. The rep knows which features to emphasize and which to skip.
- After a demo: Parallax generates a one-pager that the prospect can share internally — written in a way that helps the internal champion explain the value to stakeholders who weren't on the call.
- When the deal stalls: the rep can review the prospect profile, see what context might be missing, and generate new discovery questions to re-engage with genuine curiosity rather than just "checking in."

### Secondary User (Future Phase): The Prospect

In a future version, the prospect themselves could interact with a version of the prospect brief — answering a few questions about their situation and receiving a personalized narrative directly. This is the "self-serve" mode. For V1, the rep is the sole user; the prospect only sees the outputs the rep chooses to share.

---

## Part 4: Feature Specification

### 4.1 Product Context Layer

**What it is:** The foundation that makes everything else work. Before the tool can map a product's value to a prospect's world, it needs to deeply understand the product itself.

**How it works:**

The rep (or more likely, the enablement team or sales leader) uploads or inputs the product's core information:

- **Value propositions** — not the marketing tagline, but the actual things the product does for customers, described in concrete terms. "We help ops teams reduce manual reconciliation" is useful. "We accelerate digital transformation" is not.
- **Feature-to-benefit mapping** — what the product actually does (features) and what that means for the user (benefits), organized by use case or persona. This is the raw material the prospect brief engine draws from.
- **Differentiators** — what this product does that competitors don't, or does meaningfully better. These should be honest — if the competitor is stronger in area X but weaker in area Y, say so, because credibility matters.
- **Common objections and honest responses** — not spin, but genuine answers. "Yes, migration takes 2–3 weeks, here's what it involves and why customers say it's worth it."
- **Case studies / proof points** — real examples of customers in specific industries/sizes who experienced specific outcomes. These ground the prospect brief in reality.
- **Limitations and boundaries** — what the product *doesn't* do, or does less well. This prevents the prospect brief from overpromising.

**Input method:** Document upload (the tool should parse PDFs, docs, and markdown) and/or structured form entry. The product context should be saveable as a template — the rep sets it up once, and it persists across all prospects.

**Output tone, including "My tone" (added Phase 1):** The product profile carries a preferred output tone (professional / casual / technical / consultative). It also supports **"My tone"** — the rep supplies written guidance about their voice plus a few writing samples, and outputs emulate *how* they write (cadence, vocabulary, formality). The model emulates style only: it never reuses phrases or content from the samples verbatim, never invents facts to fit the voice, and never lets voice override the honesty and specificity principles. Sample text is capped per generation to keep token cost bounded. This is "fake authentic" in the best sense — the rep's own voice, at scale, without dishonesty.

**Why this matters:** The quality of every output downstream depends on how well the tool understands the product. If the product context is thin ("we're a CRM"), the prospect brief will be generic. If it's rich ("we're a CRM that specifically helps post-sales teams track expansion opportunities by surfacing usage patterns that predict churn or upsell readiness, and our main differentiator vs. Salesforce is that we require zero admin configuration"), the prospect brief can be genuinely specific.

### 4.2 Prospect Context Layer

**What it is:** Everything the tool knows about a specific prospect, combining what the rep provides with what the tool discovers through research.

**Structured Input Fields:**

- **Company name** (used for research enrichment)
- **Industry / vertical** (with specificity — "healthcare" is too broad; "digital health / patient engagement platforms" is useful)
- **Company size** — headcount range and/or revenue range
- **Prospect's role** — title and functional area
- **Current tools / processes** — what they're using today in the space the product addresses
- **Pain points discussed** — what came up in discovery, in the prospect's own language where possible
- **Trigger event** — what caused them to take the call (new funding, leadership change, scaling pain, competitor switch, contract renewal approaching)
- **What success looks like** — how the prospect described their desired outcome, if they did
- **Stakeholders involved** — who else is part of the decision, what their concerns might be
- **Timeline / urgency** — how quickly they need to move, what's driving the timeline
- **Competitive alternatives** — who else they're evaluating

**Freeform Notes Field:** A rich text area where the rep can paste call notes, observations, impressions, or anything else that doesn't fit the structured fields. This is where nuance lives — "she seemed hesitant when I mentioned the API integration, I think they may have been burned by a bad integration before" or "the CEO is driving this but the VP of Ops is the actual decision-maker and seemed skeptical."

**Research Enrichment (AI-Powered):**

This is a critical differentiator. When the rep inputs a company name and basic context, the tool should proactively research and surface:

- **Industry context** — key trends, challenges, and dynamics in the prospect's specific vertical. Not generic ("healthcare is changing") but situated ("digital health platforms serving hospital systems are facing pressure from CMS interoperability mandates and are investing heavily in data integration infrastructure").
- **Company-specific context** — recent news, press releases, funding announcements, leadership changes, product launches, or strategic shifts that might be relevant.
- **Common pain points for similar companies** — based on industry + size + role, what are the typical challenges someone like this prospect is dealing with? This helps the rep prepare better questions even before the first call.
- **Competitive landscape context** — who else serves this prospect's type of company, what the switching dynamics look like.

**Implementation note:** The research enrichment layer should use web search (Claude API with web search tool) to gather current, relevant information. Results should be presented as *suggested context* that the rep can review, edit, accept, or dismiss — not automatically folded into the prospect brief without the rep seeing it. The rep should always know what inputs are driving the outputs.

**Context Evolution:** The prospect profile is a living document. After each interaction, the rep adds new notes, updates pain points, marks which concerns have been addressed, and adjusts the picture. The tool should make this easy — a simple "add to this prospect" flow that doesn't require re-entering everything.

### 4.3 The Prospect Brief Engine (Core Output)

**What it is:** The primary output of the tool — a personalized narrative of what the prospect's world looks like after adopting the product.

**What it sounds like:**

The prospect brief is written as a **factual, third-person briefing for the rep** — it refers to the company and its people by name or role ("the operations team," "a CFO in this position," "[Company]'s reps"), not by addressing the prospect directly as "you." (This is a change from an earlier draft that used second person; see the amendments note at the top of this document.) It reads like someone who understands both the product and the prospect's world sat down and wrote a thoughtful, honest picture of what the prospect's situation likely looks like and how it could change — offering narrative *possibilities* rather than firm predictions.

Two things distinguish this voice:

- **Narrative ideas over false precision.** It sketches how things could plausibly look, not what will definitely happen. Instead of "onboarding takes three weeks," it says "onboarding is typically measured in weeks, and the exact path depends on how their data is structured today." It doesn't have to be concrete to be useful.
- **Confirmed vs. inferred, kept honest.** Anything the rep actually provided (fields, notes, accepted research marked "confirmed") is stated plainly. Anything extrapolated from industry patterns, role, or "inferred" research is hedged — "likely," "teams in this position often," "this may look like" — and never asserted as fact about this specific company. No invented metrics, timelines, headcounts, or quotes; a missing specific becomes a question to ask, not a fabrication.

The point of the prospect brief is to shift the rep's perspective into the prospect's world and get their wheels turning — not to pretend a certainty the data can't support.

**Example structure (not rigid — the AI should adapt to context):**

1. **The Current State** (2–3 paragraphs) — the prospect's likely world today: the friction, workarounds, and time sinks a company like this tends to face, in their language. Leads with what's confirmed; frames the rest as informed hypotheses ("teams in this position often find…"), not settled fact.

2. **Questions Worth Asking** (3–5 questions) — sharp, specific discovery questions the picture suggests, each tied to what it would confirm or uncover. These test the assumptions above and open the conversation up. They are *inline prompts within the prospect brief* and are distinct from the standalone Discovery Discovery questions (§4.6), which remain the dedicated, framework-aware gap-analysis output.

3. **Where the Product Connects** (1–2 paragraphs) — honest bridges from the prospect's situation to what the product actually does. Concrete about the connection, restrained about the claim: "this is where [capability] would matter" rather than "this will solve X."

4. **The Transformed State** (2–3 paragraphs) — narrative ideas for how the work could look different after adoption. Plausible scenes (a recurring bottleneck that eases, a manual report that stops being manual) offered as possibilities and directions, with the specificity in the texture of the scenario rather than in invented numbers.

5. **The Transition** (1 paragraph) — honest about the path to get there, kept at the level of "typically" and "expect" rather than invented specifics. Acknowledging the real cost of change is what makes the rest credible.

6. **What Stays the Same** (1 paragraph) — what the product doesn't change; what the team already does well that continues. The credibility anchor.

7. **What This Means for [Specific Stakeholders]** (optional, 1 paragraph per stakeholder) — if stakeholders are known, brief sections connecting the picture to each stakeholder's priorities.

**Tone and voice guidelines:**

- Factual and third-person — a briefing about the prospect, not a letter to them
- Narrative possibilities over firm promises — "here's what this could look like," not "you need this"
- Hedged where inferred, plain where confirmed — credibility > persuasion
- Concrete in scenario texture, not in invented figures
- Adaptive to context — a startup founder's picture is shaped differently than an enterprise VP's
- Where accepted research carries concrete stats, they're woven in with brief attribution

### 4.4 Demo Talking Points

**What it is:** A customized guide for walking through the product in a way that maps to the prospect's specific situation.

**How it's structured:**

Rather than the standard feature-by-feature demo script, this output is organized around the **prospect's pain points and workflows**:

- **Opening frame** — how to set up the demo in terms of the prospect's world ("Based on our conversation, it sounds like [specific pain point] is a major time sink for your team. Let me show you specifically how that changes.")
- **For each key pain point:** which feature(s) to show, how to describe them in the prospect's language, what to emphasize and what to skip, and what questions to ask after showing each section
- **Branching guidance** — "If they ask about X, show Y. If they seem concerned about Z, address it by..."
- **Closing frame** — how to tie the demo back to the prospect brief narrative, reinforcing the "here's what your world looks like with this in it" message

### 4.5 Follow-Up One-Pager

**What it is:** A document the rep can send after a call or demo — designed specifically to help the prospect's internal champion explain the value to stakeholders who weren't on the call.

**Why it matters:** One of the most common reasons deals stall is that the internal champion can't re-sell internally. They understood the value on the call, but when they try to explain it to their VP or their team, they default to generic language because they don't have a structured way to translate what they experienced. The one-pager gives them that structure.

**What it includes:**

- A brief recap of what was discussed (in the prospect's language, not the vendor's)
- The key pain points identified and how the product addresses each one
- A condensed version of the prospect brief — "here's what the team's workflow looks like with this in place" (factual third-person; see the amendments note and §4.3)
- Specific proof points relevant to their situation (case studies from similar companies/industries)
- Clear next steps

**Format:** Designed to be shareable — clean, skimmable, not too long. Something the champion can forward to their VP with "this is what I've been looking at, here's why I think it's worth exploring."

### 4.6 Discovery Discovery questions

**What it is:** AI-generated questions the rep should ask in the *next* conversation, based on gaps in what's currently known about the prospect.

**How it works:**

The tool analyzes the prospect context and identifies:

- **What's missing** — important context that hasn't been gathered yet (e.g., the prospect mentioned pain points but not what success looks like to them; the prospect's role is known but the decision-making process isn't)
- **What's assumed** — context the tool is working from that hasn't been directly confirmed by the prospect
- **What's surface-level** — areas where deeper understanding would significantly improve the prospect brief (e.g., "they said they're frustrated with their current tool, but we don't know specifically what about it frustrates them")

For each gap, the tool generates:

- A *suggested question* — worded in a way that's natural and conversational, not interrogative
- *Why this matters* — what the rep will be able to do with the answer (how it will improve the prospect brief or the sales approach)
- *What to listen for* — signals in the prospect's response that indicate deeper concerns or opportunities

### 4.7 Sales Framework Integration

**What it is:** Parallax adapts to how the team actually sells — whether that's a named framework, a customised version of one, or a homegrown methodology living in a Google Doc. Instead of forcing teams into Parallax's structure, Parallax learns theirs.

**Why this matters:** Sales teams don't adopt tools that ignore how they already work. But more importantly, methodologies encode real wisdom about what information matters and when — and Parallax should use that wisdom to produce better outputs. The discovery questions should ask SPIN questions if the team thinks in SPIN. The qualification view should show MEDDPICC gaps if the team qualifies in MEDDPICC. The prospect brief should emphasise the current-to-future-state gap if the team sells the gap.

The deeper reason: many of the best sales orgs have built their own methodology. They've taken pieces of MEDDPICC, blended in industry-specific qualification criteria, added their own discovery questions, and written it up in an internal playbook. A tool that offers "pick from these five frameworks" misses those teams entirely. The real feature is letting them upload their playbook and having Parallax learn from it.

**How it works — three paths to the same result:**

**Path 1: Pick a preset.** For teams that run a standard named framework, select it and go. The presets are organised by what they control:

*Qualification presets* (how do we know this deal is real?):
- **MEDDPICC** — Metrics, Economic Buyer, Decision Criteria, Decision Process, Paper Process, Identify Pain, Champion, Competition. The dominant enterprise framework.
- **BANT** — Budget, Authority, Need, Timeline. Simpler, widely used for initial qualification and high-velocity sales.
- **NEAT** — Need, Economic Impact, Access to Authority, Timeline. Popular with mid-market SaaS teams.
- **Sandler** — Pain, Budget, Decision. Emphasises qualifying out early and mutual respect. Aligns with Parallax's honesty philosophy.
- **SPICED** — Situation, Pain, Impact, Critical Event, Decision. Built for SaaS and PLG expansion motions.

*Discovery presets* (how do we uncover what matters?):
- **SPIN** — Situation, Problem, Implication, Need-Payoff. Structures questions in a progression that lets the prospect build the case for change themselves.
- **Gap Selling** — Current State, Future State, Gap. Parallax's philosophical twin — the prospect brief IS the gap visualisation.

*Messaging presets* (how do we position and communicate?):
- **Challenger** — Teach, Tailor, Take Control. The prospect brief includes a "teaching moment" — an insight the prospect hasn't considered.
- **Command of the Message** (Force Management) — Required Capabilities, Positive Business Outcomes, Metrics. Structures the conversation around outcomes the buyer cares about.
- **Value Selling** — Focuses on quantifying business impact and ROI. The prospect brief connects specific capabilities to specific financial outcomes.

Teams can pick one from each category, multiple, or none. The categories ensure the right framework shapes the right feature — MEDDPICC shapes qualification scoring, SPIN shapes discovery questions, Challenger shapes the prospect brief.

**Path 2: Start from a preset, customise it.** Pick MEDDPICC as a base, then add a "Technical Validation" criterion that's specific to this team's sales process. Rename "Paper Process" to "Procurement Review" because that's what their org calls it. Remove "Competition" because they're in a market with no direct competitors. The preset gives them the scaffolding; they make it theirs.

**Path 3: Upload your playbook.** The team drops in their sales methodology document — a PDF, doc, markdown, Notion export, whatever format they have. Claude reads it, extracts the structure, and presents it for review: "I found these qualification criteria, this discovery sequence, these stage definitions — does this look right?" The team confirms, adjusts, and saves.

This is the same pattern as the product context document upload — the AI parses, the human reviews and confirms. Instead of "tell me about your product," it's "tell me how your team sells."

This path serves three situations:
1. Teams with a documented custom methodology — they upload it and Parallax conforms to it
2. Teams with a loosely defined process — the upload forces them to articulate what they do, and the AI's interpretation helps them see their own methodology more clearly
3. Teams transitioning between methodologies — they can upload the new playbook and have Parallax help reinforce the new approach

**What the framework integration controls:**

**Prospect fields and labels.** When a framework is active, the prospect context fields display the framework's language alongside or instead of the generic labels. A MEDDPICC user sees "Champion" where generic sees "Key stakeholder." A SPIN user sees discovery notes organised by Situation/Problem/Implication/Need-Payoff. The underlying data model stays the same — the framework is a lens on the same information, not a different data structure.

**Discovery questions.** The biggest practical impact. Instead of generic "what's missing?" analysis, the discovery questions map to the active methodology:
- MEDDPICC: "You haven't identified the Economic Buyer — who has final budget authority?"
- SPIN: "You've surfaced the problem but haven't explored implications — what happens if this doesn't get solved in the next quarter?"
- Gap Selling: "The current state is clear but the future state is vague — what does success specifically look like to them?"
- Challenger: "What industry insight could you lead with that this prospect hasn't considered?"
- Custom playbook: discovery questions map to whatever the uploaded methodology defines as the critical discovery areas

**Qualification completeness.** A visual indicator on each prospect showing how complete their profile is against the active framework's criteria. A MEDDPICC prospect with no identified Champion and no Decision Process documented shows those as gaps. For custom methodologies, the qualification criteria come from whatever the playbook defines.

**Prospect Brief narrative.** Subtle but meaningful adaptation. A Gap Selling prospect brief emphasises the current-to-future-state transition explicitly. A Challenger prospect brief includes a teaching moment — an insight about the prospect's industry or situation that the rep can lead with. A MEDDPICC-aligned prospect brief connects the narrative to specific metrics and decision criteria. A custom methodology shapes the narrative according to whatever the playbook prioritises.

**Phase note:** For Phase 1, framework integration works at the prompt level — the selected framework (preset, customised, or uploaded) is included in the system prompt so the AI adapts its output structure and language accordingly. The UI-level field adaptation, qualification scoring view, and playbook upload parsing come in Phase 2. The Phase 1 UI includes the preset selection dropdowns (one per category — qualification / discovery / messaging) and a "coming soon" indicator for playbook upload, so the feature is visible even before it's fully built.

**Phase-1 build placement (as built):** the preset pickers live in **Product Setup** ("How your team sells"), alongside output tone, because the selection is stable across prospects and feeds the same system prompt as the rest of the product/methodology context. They're stored on the product profile (`frameworks: { qualification, discovery, messaging }`) and injected via a dedicated block appended to the system prompt (`prompts/frameworks.js`), so all outputs adapt and the discovery questions map to the active discovery/qualification methodology. Framework guidance never overrides Parallax's honesty and specificity principles.

### 4.8 Metrics & Pipeline Tracking

**What it is:** A lightweight tracking layer that lets reps measure the impact of using Parallax and manage prospect-level progress.

**Prospect-Level Tracking:**

For each prospect, the rep can record:

- **Pipeline stage** — customizable stages (e.g., Initial Research → Discovery → Demo → Proposal → Negotiation → Closed Won/Lost)
- **Interaction log** — dates and types of interactions (call, email, demo, follow-up), with optional duration (e.g., call length)
- **Context additions** — when new context was added to the prospect profile, creating a timeline of how understanding deepened
- **Outputs generated** — which prospect briefs, talking points, one-pagers were generated and which were shared with the prospect
- **Outcome** — won, lost, or stalled, with the rep's notes on why

**Aggregate Metrics (Dashboard):**

Across all prospects, the tool should surface:

- **Activity metrics** — number of prospects profiled, prospect briefs generated, one-pagers sent
- **Engagement patterns** — average number of context additions per prospect, correlation between context depth and outcomes
- **Pipeline health** — prospects by stage, average time in stage, stalled deals
- **Outcome analysis** — win/loss rates, and (over time) patterns in what's correlated with wins (e.g., deals where the rep used discovery questions win at a higher rate)
- **Custom metrics** — the rep should be able to define and track any metric that matters to them (call length, number of stakeholders engaged, time from first call to demo, etc.)

**Why this matters for the product story:** If a rep can show their manager "since I started using Parallax, my average deal cycle shortened by 2 weeks and my win rate on deals with 3+ stakeholders went up 15%," that's not just good for the rep — it's the kind of data that drives team-wide adoption.

---

## Part 5: Information Architecture

### Data Model (Conceptual)

```
Product Profile
├── Value propositions []
├── Feature-benefit mappings []
├── Differentiators []
├── Common objections + responses []
├── Case studies / proof points []
├── Limitations []
└── Raw uploaded documents []

Prospect Profile
├── Company info (name, industry, size)
├── Contact info (name, role, functional area)
├── Current state (tools, processes, pain points)
├── Trigger event
├── Success criteria
├── Stakeholders []
├── Timeline / urgency
├── Competitive alternatives []
├── Freeform notes (rich text)
├── Research enrichment (AI-generated, rep-reviewed)
│   ├── Industry context
│   ├── Company news
│   ├── Common pain points
│   └── Competitive landscape
├── Interaction log []
│   ├── Date
│   ├── Type (call, email, demo, etc.)
│   ├── Duration (optional)
│   ├── Notes
│   └── Context added (what new info was learned)
├── Generated outputs []
│   ├── Prospect Briefs (versioned)
│   ├── Demo talking points
│   ├── Follow-up one-pagers
│   └── Discovery questions
├── Pipeline stage
├── Custom metrics {}
└── Outcome (won/lost/stalled + notes)

Metrics Dashboard
├── Activity metrics (aggregate)
├── Pipeline view
├── Outcome analysis
└── Custom metric tracking
```

### Navigation & Screen Architecture

```
App Shell
├── Dashboard (home)
│   ├── Pipeline overview
│   ├── Recent activity
│   └── Quick-add prospect
├── Prospects (list/search/filter)
│   └── Prospect Detail
│       ├── Context tab (structured fields + notes + research)
│       ├── Outputs tab (prospect briefs, talking points, one-pagers, discovery questions)
│       ├── Timeline tab (interaction log, context evolution)
│       └── Metrics tab (prospect-specific tracking)
├── Product Setup
│   ├── Value props & features
│   ├── Differentiators & objections
│   ├── Case studies
│   └── Document upload
├── Metrics / Analytics
│   ├── Activity dashboard
│   ├── Pipeline health
│   ├── Outcome analysis
│   └── Custom metrics
└── Settings
    ├── Pipeline stage configuration
    ├── Custom metric definitions
    └── Output preferences (tone, length, format)
```

---

## Part 6: Technical Architecture

### Stack Recommendation

- **Frontend:** React (with Tailwind CSS for styling)
- **AI Layer:** Claude API (Sonnet for generation, with web search tool for research enrichment)
- **Data Persistence:** Local storage / IndexedDB for V1 (no backend needed for demo). Structured to migrate to a real backend (Supabase, Firebase, or similar) when ready.
- **Document Parsing:** Client-side for simple formats; Claude API for complex document understanding
- **Export:** Generated outputs should be exportable as markdown, PDF, or formatted for email

### AI Integration Points

**1. Research Enrichment (Prospect Context)**
- Trigger: Rep enters company name + basic context
- API call: Claude with web_search tool enabled
- Prompt strategy: Search for industry trends, company news, common pain points for the profile, competitive landscape
- Output: Structured research summary, presented as suggestions the rep can accept/edit/dismiss
- Important: Always show the rep what was found and let them curate before it feeds into generation

**2. Prospect Brief Generation**
- Trigger: Rep requests generation (manual, not automatic — the rep should control when outputs are generated)
- Inputs: Product context + Prospect context (structured fields, notes, accepted research)
- Prompt strategy: System prompt establishes the prospect brief philosophy (narrative, specific, honest, factual third-person — see §4.3/§9.5). User prompt provides all context. The prompt should instruct the model to ask itself "is this specific enough that it could only be about this one prospect?" as a quality check, and to separate confirmed context from inference.
- Output: Structured narrative following the prospect brief format, but adaptive — the model should adjust structure based on context depth

**3. Demo Talking Points Generation**
- Trigger: Manual request from rep
- Inputs: Same as prospect brief, plus any existing prospect brief (so talking points are consistent with the narrative)
- Output: Pain-point-organized demo guide with branching suggestions

**4. Follow-Up One-Pager Generation**
- Trigger: Manual request from rep, typically after a call or demo
- Inputs: Everything above, plus interaction notes from the most recent conversation
- Output: Formatted, shareable document

**5. Discovery Discovery questions Generation**
- Trigger: Manual request, or suggested when context gaps are detected
- Inputs: Current prospect context (the model analyzes what's present and what's missing)
- Output: Prioritized questions with reasoning and listening guidance

### Prompt Architecture Principles

- **Product context goes in the system prompt** (or a persistent context block) — it's stable across prospects
- **Prospect context goes in the user prompt** — it's specific to each generation
- **Previous outputs should be available as context** for consistency — the prospect brief should inform the talking points, the talking points should inform the follow-up
- **The model should be instructed to flag when it's speculating** — if it doesn't have enough context to be specific about something, it should say "I'm assuming X based on [industry pattern / company size / role]; confirm this with the prospect" rather than presenting assumptions as facts
- **Tone and voice should be configurable** — different sales orgs have different communication styles, and the rep should be able to adjust

---

## Part 7: UI/UX Principles

### Overall Aesthetic Direction

The tool should feel professional but warm — like a well-designed workspace, not a dashboard full of widgets. It should communicate "I'm here to help you think about your prospect more deeply" not "I'm a productivity tool that will 10x your output."

- Clean, readable typography — the outputs are text-heavy and need to be comfortable to read and edit
- Generous whitespace — this is a thinking tool, not a data-dense dashboard
- Subtle, confident color palette — not corporate blue, not startup neon. Something that says "craft" and "care"
- Clear visual hierarchy — the prospect's context and the generated outputs are the stars, not the UI chrome

### Key Interaction Patterns

**Context entry should feel like taking notes, not filling out a form.** The structured fields are there for organization, but the experience should be fluid — the rep should be able to jump between fields, add freeform notes anywhere, and never feel like they're doing data entry. Consider a hybrid approach: structured fields for the basics, with a rich text area that's always visible for capturing the messy, nuanced, human-observed details that don't fit in dropdowns.

**Research enrichment should feel like having a smart colleague who did the homework.** When the AI surfaces industry context or company news, it should feel like a briefing, not a data dump. Present findings as readable summaries with clear sourcing, and make it easy to accept, edit, or dismiss each finding.

**Output generation should feel deliberate, not automatic.** The rep presses a button to generate, reviews the output, edits it, and then decides what to do with it. This is not a tool that fires off AI content without human review. The generation moment should feel intentional — "I have enough context, let's see what this looks like."

**Editing generated content should be first-class.** The rep needs to be able to edit any generated output easily — rewrite sections, add their own language, remove things that don't fit, add details the AI missed. The edit experience should be as good as writing in a modern text editor.

**The timeline should tell the story of the relationship.** When a rep looks at a prospect's timeline, they should see the arc of the engagement: when context was added, when outputs were generated, what interactions happened, how the understanding deepened over time. This is valuable both for the rep (remembering where things stand) and for handoffs (if a new rep takes over the account).

---

## Part 8: Anti-Patterns to Avoid

These are specific failure modes the implementation should be designed to prevent:

**1. The Mail Merge Problem**
If the prospect brief reads like a template with variables swapped in, it's failing. The AI should be prompted to generate *from* the context, not to fill in blanks in a template. Every output should be structurally different based on the prospect's situation — a startup founder gets a different narrative *shape* than an enterprise VP, not just different words in the same shape.

**2. The Feature Dump**
The prospect brief is not a feature list in narrative form. It's a description of the prospect's transformed experience. Features are the mechanism, not the story. "Your team uses our automated reconciliation engine" is a feature statement; "Your analyst's Thursday afternoon frees up because the report that used to take three hours generates itself overnight" is an experience statement.

**3. The Overconfidence Problem**
If the tool doesn't have enough context, it should say so — not fill in the gaps with plausible-sounding assumptions presented as facts. The AI should be explicitly prompted to flag uncertainty and suggest what additional context would improve the output. An prospect brief that says "we'd need to learn more about your data infrastructure to map this part specifically" is more credible than one that guesses.

**4. The Productivity Trap**
This tool should make reps *think more deeply* about their prospects, not think less. If it's being used to fire off generic-feeling content faster, it's failing. The design should encourage engagement with the context — reading the research, considering the gaps, reviewing the outputs critically — not just pressing "generate" and copying the result.

**5. The Stale Context Problem**
Prospect profiles that don't get updated become misleading. The design should make it easy to add context after every interaction and should surface prompts when a profile hasn't been updated in a while ("You had a call with [prospect] 3 days ago — anything to add?").

---

## Part 9: Phase 1 — MVP Build Specification (Claude Code Handoff)

This section is the concrete implementation guide for Phase 1. It tells Claude Code exactly what to build, how, and in what order.

### 9.1 Stack & Project Structure

**Framework:** React (Vite for build tooling, not Next.js — no server-side rendering needed for Phase 1)
**Styling:** Tailwind CSS with a custom design token layer (CSS custom properties for colours, typography, spacing). This makes the visual design swappable later without touching component logic.
**Data Persistence:** IndexedDB via Dexie.js (a clean wrapper). Structure the data layer as a service with a consistent interface so it can be swapped for Supabase/Firebase later without rewriting components.
**AI Layer:** Claude API (Anthropic SDK, browser-compatible). Use Sonnet for all generation. Web search tool enabled for research enrichment.
**Rich Text Editing:** TipTap (ProseMirror-based) for editing generated outputs and freeform notes. Lightweight, extensible, and produces clean HTML/markdown.
**State Management:** React Context + useReducer for app state. No Redux — the state shape is simple enough that Context handles it cleanly.
**Routing:** React Router (v6+). Minimal route structure.

```
parallax/
├── src/
│   ├── components/
│   │   ├── layout/          # Shell, nav, sidebar
│   │   ├── product/         # Product context setup screens
│   │   ├── prospect/        # Prospect profile, context entry
│   │   ├── research/        # Research enrichment display
│   │   ├── outputs/         # Prospect Brief, talking points, one-pager, discovery questions
│   │   ├── editor/          # TipTap-based rich text editor wrapper
│   │   └── common/          # Buttons, inputs, cards, loading states
│   ├── services/
│   │   ├── ai.js            # Claude API integration (all prompts live here)
│   │   ├── research.js      # Web search + enrichment logic
│   │   ├── storage.js       # IndexedDB via Dexie (swappable interface)
│   │   └── export.js        # Markdown/PDF export (Phase 3, stub for now)
│   ├── prompts/
│   │   ├── system.js        # System prompt builder (product context → system prompt)
│   │   ├── prospect brief.js  # Prospect Brief generation prompt
│   │   ├── talking-points.js
│   │   ├── one-pager.js
│   │   ├── discovery questions.js
│   │   └── research.js      # Research enrichment prompt
│   ├── context/
│   │   ├── AppContext.jsx    # Global state (current product, current prospect)
│   │   └── reducers.js
│   ├── hooks/
│   │   ├── useProspect.js   # CRUD operations for prospects
│   │   ├── useProduct.js    # CRUD operations for product context
│   │   └── useGenerate.js   # AI generation with loading/streaming state
│   ├── styles/
│   │   └── tokens.css       # Design tokens (CSS custom properties)
│   └── App.jsx
├── public/
└── package.json
```

### 9.2 Route Structure

```
/                           → Dashboard (prospect list, stage filter; quick-start when empty)
/welcome                    → Welcome / quick-start checklist
/product                    → Product context setup (incl. tone + sales frameworks)
/prospect/new               → New prospect creation
/prospect/import            → CSV/spreadsheet import
/prospect/:id               → Prospect detail (tabbed: context | outputs | notes)
/prospect/:id/brief      → Generate/view prospect brief
/prospect/:id/talking-points → Generate/view talking points
/prospect/:id/one-pager     → Generate/view one-pager
/prospect/:id/discovery questions     → Generate/view discovery questions
/settings                   → API key, output preferences
```

Keep it flat. No deeply nested routes. The prospect detail page is the hub — everything for a prospect is accessible from there via tabs or action buttons.

### 9.3 Data Model (IndexedDB / Dexie Schema)

```javascript
// Database schema
const db = new Dexie('envision');
db.version(1).stores({
  products: '++id, name, createdAt',
  prospects: '++id, productId, companyName, pipelineStage, createdAt, updatedAt',
  research: '++id, prospectId, type, status, createdAt',
  outputs: '++id, prospectId, type, version, createdAt',
  notes: '++id, prospectId, createdAt'
});

// Product shape
{
  id: auto,
  name: 'Acme CRM',
  valueProps: [{ title: '', description: '' }],
  features: [{ name: '', benefit: '', category: '' }],
  differentiators: [{ vs: '', advantage: '', detail: '' }],
  objections: [{ objection: '', response: '' }],
  caseStudies: [{ industry: '', companySize: '', outcome: '', detail: '' }],
  limitations: [''],
  rawDocuments: [{ name: '', content: '', uploadedAt: '' }],
  tone: 'professional', // 'casual' | 'technical' | 'consultative' | 'my-tone'
  // "My tone": the rep's own voice. Used only when tone === 'my-tone'.
  // The model emulates HOW they write (style), never copies content, and
  // never lets voice override the honesty/specificity principles.
  toneGuide: { instructions: '', samples: [/* { name, content } */] },
  frameworks: {           // §4.7 Sales Framework Integration (Phase 1: prompt-level)
    qualification: '',    // e.g. 'meddpicc' | 'bant' | 'neat' | 'sandler' | 'spiced'
    discovery: '',        // e.g. 'spin' | 'gap-selling'
    messaging: '',        // e.g. 'challenger' | 'command-of-message' | 'value-selling'
  },
  createdAt: timestamp,
  updatedAt: timestamp
}

// Prospect shape
{
  id: auto,
  productId: ref,
  companyName: '',
  website: '',           // domain — identity anchor for research disambiguation
  industry: '',
  industryDetail: '',   // specific vertical, not just "healthcare"
  companySize: '',       // range: '10-50', '50-200', '200-1000', '1000+'
  contactName: '',
  contactRole: '',
  contactFunctionalArea: '',
  currentTools: [''],
  painPoints: [{ description: '', source: 'discovery|research|assumed', priority: 'high|medium|low' }],
  triggerEvent: '',
  successCriteria: '',
  stakeholders: [{ name: '', role: '', concerns: '' }],
  timeline: '',
  urgency: 'exploring|evaluating|deciding|urgent',
  competitors: [{ name: '', notes: '' }],
  freeformNotes: '',     // rich text (HTML from TipTap)
  researchAccepted: {},  // enrichment findings the rep has reviewed and accepted
  pipelineStage: 'research|discovery|demo|proposal|negotiation|closed-won|closed-lost',
  createdAt: timestamp,
  updatedAt: timestamp
}

// Research shape
{
  id: auto,
  prospectId: ref,
  type: 'industry|company|painpoints|competitive',
  content: '',           // the research finding
  source: '',            // where it came from
  status: 'pending|accepted|dismissed',
  createdAt: timestamp
}

// Output shape
{
  id: auto,
  prospectId: ref,
  type: 'prospect-brief|talking-points|one-pager|discovery-questions',
  version: 1,            // increments on regeneration
  content: '',           // the generated content (markdown or HTML)
  editedContent: '',     // rep's edited version (if different from generated)
  isEdited: false,
  inputSnapshot: {},     // snapshot of prospect context at generation time
  createdAt: timestamp
}
```

### 9.4 Core User Flows (Build in This Order)

**Flow 0: Welcome / Quick-start (added Phase 1)**
New reps shouldn't have to guess the flow. A Welcome page (reachable anytime from the sidebar, and shown on the dashboard when the workspace is empty) presents a live quick-start checklist that checks itself off as the workspace fills in: (1) add your Claude API key, (2) set up your product — upload docs and let Parallax extract, then review, (3) add prospects via CSV or by hand, (4) generate outputs. It describes only flows that actually exist and only lights up the "generate" step once there's a prospect to work with.

**Dashboard prospect list (added Phase 1):** each prospect card carries a colored pipeline-status indicator (matched by a dot in the sidebar), and the dashboard offers a stage filter — "All" plus only the stages that have prospects, each with a live count — so a rep can look at just their discovery deals, just what's in negotiation, etc. This is a lightweight Phase-1 slice of the tracking described in §4.8; the aggregate metrics dashboard remains Phase 2.

**Flow 1: Product Setup**
The rep sets up their product context once. This is the foundation everything else builds on.

Screen: A single-page form with expandable sections (value props, features, differentiators, objections, case studies, limitations). Each section uses a repeatable field pattern — "add another" button that appends a new entry. Include a document upload area where the rep can drop a PDF or doc containing product info; on upload, send the document content to Claude with a prompt that extracts and structures the information into the appropriate fields, presenting the extraction for the rep to review and accept/edit.

The product context should feel substantial but not overwhelming. Pre-populate section headers with guidance text: "What does your product actually do for customers? Not the tagline — the real, concrete things." This nudges the rep toward specificity, which improves every downstream output.

**Flow 2: New Prospect**
The rep creates a new prospect. The minimum viable input is company name + industry + contact role. Everything else is optional at creation — the profile gets richer over time.

On saving with at least a company name and industry, immediately offer to run research enrichment. Don't auto-run it — present a button: "Research this prospect's industry and company." The rep should feel in control of when AI kicks in.

**Flow 2b: CSV / Spreadsheet Import**
The rep uploads a CSV (or .xlsx) containing prospect data — typically exported from a CRM, a lead list from marketing, or a personal tracking spreadsheet.

The import flow:

1. **Upload:** The rep drops a file or clicks to browse. Accept .csv, .tsv, and .xlsx formats.
2. **AI-powered column mapping:** Send the column headers and the first 3-5 rows to Claude with a prompt like: "Here are the headers and sample data from a prospect spreadsheet. Map each column to the corresponding Parallax prospect field (companyName, website, industry, companySize, contactName, contactRole, currentTools, painPoints, triggerEvent, etc.) or mark it as 'unmapped' if it doesn't correspond to anything. Return the mapping as JSON." Present the suggested mapping to the rep as a simple review screen — each CSV column paired with the Parallax field it maps to, with dropdowns to change the mapping or mark a column as "skip."
3. **Preview:** Show the first few prospects as they'd appear after import, so the rep can confirm the data looks right before committing.
4. **Import:** Create prospect records in bulk. Each imported prospect gets the same minimum treatment as a manually created one — it shows up in the prospect list, ready for research enrichment and context building.
5. **Post-import nudge:** After import, surface a message like "12 prospects imported. Most are missing pain points and discovery context — these will produce better prospect briefs after you add notes from your conversations."

**Why AI-powered mapping matters:** Reps export data from dozens of different sources. One CRM says "Account Name," another says "Company," a personal spreadsheet says "Org." A manual mapping UI where the rep has to match 15 columns is tedious enough that they won't bother. Claude reading the headers and saying "I think 'Org' is your company name and 'POC Title' is the contact role — right?" takes ten seconds and removes the friction that kills adoption of import features.

**What the import should NOT do:** It should not auto-run research enrichment or generate prospect briefs for imported prospects. Bulk-imported data is typically thinner than manually entered data — a CRM export might have company name, contact, and industry, but no pain points, no trigger event, no discovery notes. The tool should make it easy to import and then clearly signal which prospects need more context before the AI can be useful. Generating confident prospect briefs from thin imported data would violate the product's core principle of specificity over generality.

**Flow 3: Research Enrichment**
When the rep triggers research, make 2-3 Claude API calls with web search enabled:
1. Industry context: "[industry] + [company size] common challenges trends 2026"
2. Company-specific: "[company name] news funding product launches"
3. Pain points: "[industry] + [contact role] daily frustrations operational challenges"

Present results as individual cards, each with the finding summary, source attribution, and three actions: Accept (folds into prospect context), Edit (opens inline editor, then accepts), Dismiss (removes from view). Accepted findings populate into the prospect's `researchAccepted` field and are included in all future generation prompts.

**Important interaction detail:** Research cards should stream in as they complete, not block on all three finishing. The rep can start reading and acting on the first result while the others load.

**Identity disambiguation (added Phase 1):** A company name alone is ambiguous — many businesses share one. Before trusting any company-specific fact, the company-research prompt must confirm identity against the anchors it has (the prospect's `website`, vertical, and size) and must not blend details from same-named companies. When more than one plausible company matches and the model can't tell which is the prospect, it returns a single "confirm which company" finding listing the candidates with distinguishing details (website, HQ, size, focus) instead of guessing — the `website` field is the strongest anchor for avoiding this.

**Prefer concrete, sourced stats (added Phase 1):** Research should favor specific, sourced numbers the rep can quote — a benchmark, market size, adoption rate, typical cost or time — over general observations, and never invent or approximate a figure to seem precise. Accepted stats then flow into the prospect brief (woven in with brief attribution), so a rep who runs research walks into the conversation more informed even when the profile itself is thin.

**Flow 4: Prospect Brief Generation**
The core output. When the rep hits "Generate Prospect Brief" from a prospect's profile:

1. Build the prompt (see Prompt Architecture below)
2. Stream the response into a rich text editor
3. The output appears in a reading view first — clean, formatted, comfortable to read
4. A prominent "Edit" button switches to editor mode (TipTap) where the rep can rewrite, add, remove
5. The original generated version is always preserved; the edited version is tracked separately
6. If the rep generates again later (after adding more context), it creates a new version, not an overwrite

**The prospect brief should stream.** Watching it appear word by word is part of the experience — it feels generative and intentional, not like downloading a file. Use the Claude API's streaming response.

**Flow 5: Other Outputs (Talking Points, One-Pager, Discovery questions)**
Same pattern as the prospect brief: manual trigger, streaming generation into a rich text editor, editable output with version history. Each output type gets its own dedicated prompt (see prompts/ directory) but shares the same generation UI pattern.

**Key dependency:** If an prospect brief already exists for this prospect, include it as context when generating talking points and the one-pager, so the outputs are consistent with each other. Discovery questions should be generated from the prospect context *without* the prospect brief, since their job is to identify what's missing, not riff on what's already been generated.

### 9.5 Prompt Architecture (Detailed)

This is where the product's quality lives. Bad prompts make Parallax a ChatGPT wrapper. Good prompts make it a perspective-shifting tool.

**System Prompt (shared across all generation types):**

```
You are Parallax, a tool that helps B2B sales reps bridge the empathy gap 
between their product expertise and their prospect's reality.

Your job is to help the rep step into the prospect's shoes — to see their 
own product from the outside, through the eyes of someone evaluating it for 
the first time with all the uncertainty, risk, and organisational complexity 
that involves.

You are also helping the prospect imagine forward — to see what their 
specific world looks like with this product in it, described in their 
language, about their workflows, with their pain points resolved in 
concrete terms.

PRODUCT CONTEXT:
{product context JSON — value props, features, differentiators, 
objections, case studies, limitations}

CRITICAL PRINCIPLES:
- Specificity over generality. If you could swap the company name and the 
  output would still make sense, it's too generic. Rewrite.
- Narrative over bullets. Describe experiences, not features.
- Honest, not aspirational. If the product doesn't solve something, say so.
  If adoption involves real friction, describe the transition honestly.
- Flag your assumptions. If you don't have enough context to be specific, 
  say what you'd need to learn — or move it into a question to ask — rather 
  than presenting guesses as facts. Separate what's confirmed (rep-provided) 
  from what's inferred (industry pattern), and hedge the inferred.
- Write in a factual, third-person register. Refer to the company and its 
  people by name or role — NOT "you / your". It's a briefing about the 
  prospect, not a letter to them. Favor narrative possibilities over false 
  precision.
- The prospect thinks about their day, their team's frustration, the report 
  their boss needs by Thursday, the last migration that went badly. They do 
  NOT think in features, workflows, or integrations. Write in their frame, 
  not the product's frame.
```

> **Note:** an earlier draft of this system prompt instructed second person ("your team," "your Monday morning"). That was reversed during Phase 1 testing — see the amendments note at the top of this document and §4.3.

**Prospect Brief Prompt:**

```
Generate an Prospect Brief for this prospect — a grounded picture of their 
world today and how it could change with our product. This is a briefing 
for the rep: sharpen how they understand the prospect's reality, offer 
narrative possibilities rather than firm predictions, and surface the 
questions worth asking.

PROSPECT CONTEXT:
{prospect JSON — all fields, research findings, freeform notes}

VOICE:
- Factual, third-person. Refer to the company and its people by name or 
  role ("the operations team," "[Company]'s reps") — do NOT address the 
  prospect as "you" or describe "your Monday morning."
- Narrative ideas over concrete claims. Avoid false precision: "onboarding 
  is typically measured in weeks, and depends on how their data is 
  structured today," not "onboarding takes three weeks."

HONESTY:
- State rep-provided context plainly; hedge anything inferred ("likely," 
  "teams in this position often") and never assert it as fact.
- Invent nothing. A missing specific becomes a question, not a fabrication.
- Weave in accepted research stats with brief attribution.

STRUCTURE (adapt to context depth — more context = sharper picture; less = 
more hedged possibilities and more questions):

1. THE CURRENT STATE (2-3 paragraphs) — the prospect's likely world today, 
   confirmed first, the rest framed as informed hypotheses.
2. QUESTIONS WORTH ASKING (3-5) — sharp discovery questions the picture 
   suggests, each tied to what it would confirm or uncover.
3. WHERE THE PRODUCT CONNECTS (1-2 paragraphs) — honest bridges from their 
   situation to what the product does.
4. THE TRANSFORMED STATE (2-3 paragraphs) — narrative ideas for how the 
   work could look different, as possibilities not guarantees.
5. THE TRANSITION (1 paragraph) — honest about the path, at the level of 
   "typically" rather than invented specifics.
6. WHAT STAYS THE SAME (1 paragraph) — the credibility anchor.
7. FOR [STAKEHOLDER] (optional, if stakeholders are listed).

BEFORE YOU FINISH: (1) Have you asserted anything as fact that you're 
actually inferring? Hedge it or move it into "Questions worth asking." 
(2) Have you slipped into "you"? Rewrite it in the factual third person.
```

**Discovery Discovery questions Prompt:**

```
Analyse the prospect context below and identify what's MISSING — the gaps 
in understanding that, if filled, would make the prospect brief significantly 
more specific and useful.

PROSPECT CONTEXT:
{prospect JSON}

For each gap, provide:
1. A suggested question — worded conversationally, as something a rep would 
   naturally ask in a discovery call. Not interrogative.
2. Why this matters — what the rep will be able to do with the answer. How 
   will it improve the prospect brief or the sales approach?
3. What to listen for — signals in the prospect's response that indicate 
   deeper concerns or opportunities.

Categorise gaps as:
- MISSING: important context that hasn't been gathered
- ASSUMED: context the tool is working from that hasn't been confirmed
- SURFACE: areas where deeper understanding would significantly improve 
  specificity

Prioritise by impact on output quality. Lead with the gaps that would most 
dramatically improve the prospect brief if filled.
```

(Talking points and one-pager prompts follow similar patterns — include them in the prompts/ directory with the same level of specificity.)

### 9.6 API Integration Details

**Authentication:** The Claude API key will need to be provided by the user in a settings screen (stored in localStorage, never exposed in the UI after entry). For a production version, this would move to a backend proxy — but for Phase 1 (personal use / demo), client-side API calls with a user-provided key are acceptable and avoid the need for a server.

**API Call Pattern:**

```javascript
// services/ai.js
import Anthropic from '@anthropic-ai/sdk';

const getClient = () => {
  const apiKey = localStorage.getItem('envision_api_key');
  if (!apiKey) throw new Error('API key not configured');
  return new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
};

export async function generateProspect Brief(product, prospect, onChunk) {
  const client = getClient();
  const systemPrompt = buildSystemPrompt(product);
  const userPrompt = buildProspect BriefPrompt(prospect);
  
  const stream = await client.messages.stream({
    model: 'claude-sonnet-4-6',
    max_tokens: 4000,
    system: systemPrompt,
    messages: [{ role: 'user', content: userPrompt }]
  });

  let fullText = '';
  for await (const chunk of stream) {
    if (chunk.type === 'content_block_delta') {
      fullText += chunk.delta.text;
      onChunk(fullText); // Update the UI progressively
    }
  }
  return fullText;
}

export async function runResearchEnrichment(companyName, industry, companySize, contactRole) {
  const client = getClient();
  
  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 3000,
    tools: [{ type: 'web_search_20250305', name: 'web_search' }],
    messages: [{
      role: 'user',
      content: `Research the following company and their industry to help a sales rep understand their world:

Company: ${companyName}
Industry: ${industry}  
Size: ${companySize}
Key contact role: ${contactRole}

Find and summarise:
1. Current industry trends and pressures affecting companies like this
2. Recent company news (funding, launches, leadership changes, strategy shifts)
3. Common operational pain points for ${contactRole} roles at ${companySize} ${industry} companies

Format each finding as a separate section with a clear title, 2-3 sentence summary, and source attribution. Flag confidence level (confirmed from source vs. inferred from industry patterns).`
    }]
  });

  // Parse the response, extracting text blocks and any web search results
  return parseResearchResponse(response);
}
```

**Streaming UX:** Use the `onChunk` callback to update the TipTap editor content in real time. The editor should be in read-only mode during streaming, switching to editable when generation completes. Show a subtle progress indicator (not a spinner — something like a gentle pulse on the text cursor).

**Error Handling:** API failures should surface clearly but not dramatically. "Research couldn't find recent information about this company — try adding more context or running the search again" is better than a red error banner. Rate limits should queue and retry with a "still working..." message.

### 9.7 Design Approach (Phase 1)

**For Phase 1, build with clean defaults — not final branding, but intentionally not ugly.**

Set up the design token layer (tokens.css) from the start:

```css
:root {
  /* Surfaces */
  --surface-bg: #fafaf9;
  --surface-card: #ffffff;
  --surface-elevated: #ffffff;
  
  /* Text */
  --text-primary: #1a1a1a;
  --text-secondary: #6b6b6b;
  --text-muted: #9a9a9a;
  
  /* Borders */
  --border-default: #e5e5e5;
  --border-strong: #d4d4d4;
  
  /* Accent (one colour, used sparingly) */
  --accent: #2563eb;
  --accent-soft: #eff6ff;
  
  /* Typography */
  --font-body: 'Inter', system-ui, sans-serif;
  --font-reading: 'Source Serif 4', Georgia, serif;
  
  /* Spacing rhythm */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  
  /* Radius */
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
}
```

**Key design decisions for Phase 1:**

1. **The prospect brief output renders in the reading font** (`--font-reading`), not the UI font. This immediately differentiates it from the app chrome and signals "this is the content that matters." Everything else (nav, forms, buttons) uses the body font.

2. **The layout is a simple sidebar + main content area.** Sidebar has the prospect list and navigation. Main area shows whichever view is active. No complex dashboard layout — keep it simple and generous with space.

3. **The prospect detail page uses horizontal tabs** (Context | Outputs | Notes), not a vertical sidebar within the main content. Three tabs max.

4. **Generated outputs render in a clean reading view** with generous margins, comfortable line height (1.7), and a maximum content width of ~680px. Think "Medium article" not "Notion page."

5. **The input experience should not look like a CRM form.** Use open-ended text areas with placeholder text as guidance, not rigid field labels. The freeform notes area should be the most prominent field, not hidden at the bottom.

**When to bring in Claude Design (Phase 2-3):** Once the product works and you've used it enough to know which screens matter most, take it to Claude Design with the working app and say: "This is a tool about empathy and perspective-shifting in sales. It should feel like a thoughtful workspace, not a dashboard. Here's what it does [screen recordings]. Give me a visual identity and design system." Claude Design will produce a palette, typography refinement, component styles, and layout adjustments. You update tokens.css and component styles; the app transforms without rebuilding.

---

## Part 10: Phase 2 — HubSpot Integration Architecture

### 10.1 How HubSpot Integration Works (Technical)

HubSpot's API is public and free. No partnership, no approval process, no fees. Here's the architecture:

**Authentication flow:**
1. Register as a HubSpot developer (free) at developers.hubspot.com
2. Create an app in the developer portal — this gives you a client ID and client secret
3. In Parallax, add a "Connect HubSpot" button that initiates OAuth 2.0
4. The user authorises access, HubSpot redirects back with a code
5. Exchange the code for an access token + refresh token
6. Store tokens securely; use the refresh token to maintain access

**What you read from HubSpot (automatic sync):**

```
HubSpot Contacts  →  Prospect.contactName, contactRole
HubSpot Companies →  Prospect.companyName, industry, companySize  
HubSpot Deals     →  Prospect.pipelineStage, timeline
HubSpot Notes     →  Prospect.freeformNotes (appended)
HubSpot Activities → Interaction log (calls, emails, meetings)
```

**What you write back to HubSpot:**

```
Prospect Brief created    →  Note on Deal record
One-pager generated     →  Note on Deal record  
Talking points created  →  Note on Deal record
Deal stage changes      →  Deal.pipeline stage update
Custom properties       →  "parallax_depth_score", "brief_shared"
```

**HubSpot API endpoints you'll use:**

```
GET  /crm/v3/objects/contacts        — read contacts
GET  /crm/v3/objects/companies       — read companies
GET  /crm/v3/objects/deals           — read deals
GET  /crm/v3/objects/notes           — read engagement notes
POST /crm/v3/objects/notes           — create notes
GET  /crm/v3/associations/{from}/{to} — find related records
PATCH /crm/v3/objects/deals/{id}     — update deal properties
```

**Sync strategy:** Pull-on-demand, not real-time sync. When the rep opens a prospect in Parallax, check if it's linked to a HubSpot contact/deal, and pull the latest data. When the rep generates an output, push a note back. Don't try to build a real-time bidirectional sync — it's complex, brittle, and unnecessary for Phase 2.

### 10.2 UX for HubSpot Connection

**In Settings:** A "Connect CRM" section with a "Connect HubSpot" button. On click, opens HubSpot's OAuth screen. On success, shows "Connected to [portal name]" with a disconnect option.

**In prospect creation:** If HubSpot is connected, show an "Import from HubSpot" option alongside manual creation. The rep searches their HubSpot contacts/deals, selects one, and the prospect profile pre-populates with everything HubSpot knows. The rep then adds the nuance (pain points from discovery, freeform observations, etc.).

**In output generation:** After generating an prospect brief or one-pager, show a "Save to HubSpot" button that creates a note on the linked deal record. The note should be formatted cleanly — not a raw markdown dump, but a readable note with a header like "Parallax: Prospect Narrative — [date]".

### 10.3 Phase 2 Infrastructure

HubSpot OAuth requires a server-side component (the token exchange can't happen client-side securely). This is where Phase 2 introduces a lightweight backend:

**Option A (simpler):** Supabase Edge Functions for the OAuth flow + Supabase Postgres for data persistence. Migrate the IndexedDB data model to Supabase tables. This gives you auth, database, and serverless functions in one platform.

**Option B:** A minimal Express/Fastify server on Railway or Fly.io, handling OAuth and proxying API calls (both HubSpot and Claude). This also removes the "user enters their API key" requirement from Phase 1, since the Claude API key lives server-side.

Either way, the Phase 1 IndexedDB data model is designed to map directly to database tables, so the migration is structural, not conceptual.

### 10.4 HubSpot App Marketplace (Phase 3)

When you have a working product with HubSpot integration and a few real users, you can list on the HubSpot App Marketplace. Requirements:

- Three installs in different HubSpot portals
- OAuth 2.0 authentication (you'll already have this)
- Privacy policy and terms of service
- A demo video showing the integration
- App review by HubSpot's team

The marketplace listing becomes a discovery channel — sales teams browsing for enablement tools find Parallax natively inside their HubSpot ecosystem. Zero listing fees, zero revenue share.

---

## Part 11: Business Model

### Pricing

**Free trial:** 3 prospects, full feature access, no time limit. Enough to experience the full value loop but not enough to run a pipeline on.

**Individual:** $29/seat/month. Unlimited prospects, 1 product profile, full generation and editing capabilities.

**Team:** $49/seat/month. Shared product profiles across the team, team pipeline view, aggregate metrics, prospect handoff between reps.

### Unit Economics

At $29/seat/month, your per-user API cost is roughly $6-8/month for an active rep (25-30 prospects/month, full output cycle). That's 72-79% gross margin before infrastructure costs, which at Phase 2 scale (Supabase free tier, minimal compute) are negligible.

### Go-to-Market

Phase 1 (portfolio piece): use it in interviews, show it to sales leaders you know, get feedback. No marketing, no pricing.

Phase 2 (soft launch): add billing (Stripe), invite 10-20 reps to use it for real. Learn whether the value loop works in practice. Iterate based on real usage patterns.

Phase 3 (marketplace): list on HubSpot App Marketplace. This is your primary discovery channel. Write a positioning statement that differentiates from the content-management enablement platforms: "Those tools manage what your team already has. Parallax creates what they're missing — a prospect-specific narrative that bridges the gap between your product and their reality."

---

## Part 12: Success Criteria

How we know Parallax is working:

**For the rep (the perspective shift):**
- They go into calls thinking about the prospect's world first, not their product's features
- They can articulate the prospect's reality back to them in a way that builds trust — because they've genuinely engaged with what that reality feels like, not just what it looks like on paper
- They catch their own assumptions — moments where they were projecting the product's logic onto the prospect instead of meeting the prospect where they are
- Their follow-up materials feel personalized without taking 45 minutes to create
- They can identify why deals are stalling and what context they're missing
- Their close rate on complex, multi-stakeholder deals improves — because they're not just pitching better, they're *understanding* better

**For the prospect (the imagination bridge):**
- They feel *understood*, not sold to — the rep clearly gets their world, not just their industry vertical
- They can explain the product's value to their own team in their own language, because the materials they've been given already speak that language
- They can envision the transformed state specifically enough to make a confident decision — not because someone convinced them, but because someone helped them *see it*
- The sales process feels consultative, not transactional — like working with an advisor who's invested in their outcome, not a vendor hitting quota

**For the product (Parallax itself):**
- It's genuinely useful enough that the rep opens it before every call
- The outputs are good enough to share with prospects without heavy editing
- It makes the rep's *thinking* about the prospect deeper, not just their *output* faster
- It can be demoed in an interview and immediately communicates the builder's understanding of sales enablement

---

## Appendix A: Naming

**Working title: Parallax**

The name captures the core value proposition: helping people *see* themselves in a future state. It works as both a noun ("share the Parallax with the prospect") and a verb ("let me Parallax this for them"). It's simple, memorable, and communicates the tool's philosophy without needing explanation.

Alternative candidates if Parallax is taken or doesn't land: **Resonate** (the prospect resonates with the offering), **Mirror** (reflecting the prospect's world back to them with the product in it), **Bridge** (connecting the product's world to the prospect's world).

---

## Appendix B: Competitive Positioning

Parallax occupies a different lane than existing sales enablement tools:

**Not demand gen (SalesBridge, Apollo, Outreach):** Those tools help you GET the meeting — prospecting, outreach, appointment setting. Parallax helps you make the meeting MATTER.

**Not content management (Seismic, Highspot, Showpad):** Those tools manage existing sales content — decks, case studies, battlecards. Parallax generates new, prospect-specific content that doesn't exist until the rep inputs context.

**Not call coaching (Gong, Chorus):** Those tools analyse what happened on calls after the fact. Parallax prepares the rep BEFORE the call with prospect-specific insight.

**Not CRM (HubSpot, Salesforce):** CRMs track the deal. Parallax deepens the rep's understanding of what the deal actually looks like from the prospect's side.

**Parallax's unique position:** It's the only tool focused on the interpretive gap between product expertise and prospect reality. It helps reps think, not just execute. It produces something specific to each prospect, not generic to the industry. And it treats the rep's perspective shift as part of the value, not just the output.

The closest adjacent concept is "digital sales rooms" (Dock, Aligned) — shared spaces where reps and buyers collaborate. But digital sales rooms are containers for content; Parallax generates the content itself. They could be complementary: Parallax creates the personalized narrative, and a digital sales room is where you share it.
