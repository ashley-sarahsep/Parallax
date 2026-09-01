# Parallax — Test Data Pack

## The Product: Fieldwork

**What it is:** A workforce coordination platform for companies with distributed field teams — technicians, installers, inspectors, merchandisers, anyone who does work at a physical location that isn't an office. Fieldwork replaces the patchwork of spreadsheets, group texts, and disconnected scheduling tools that most field ops teams cobble together.

**Why this product:** It's complex enough to produce interesting prospect briefs (multiple user types, real operational pain points, measurable ROI) and the domain is adjacent to Ashley's MainEvent experience (field teams, distributed operations, location-based work) so she can evaluate whether the AI outputs actually make sense.

---

### Product Context (enter this into Parallax's product setup)

**Value Propositions:**

1. Field teams see their full schedule, job details, and customer history on their phone before they arrive — no more calling dispatch to ask "what am I walking into?"
2. Back-office coordinators assign and re-route jobs in real time based on location, skill, and availability — stops the 45-minute morning scramble of "who's going where"
3. Customers get automated appointment windows, tech-on-the-way notifications, and post-visit surveys — the experience goes from "we'll be there sometime Tuesday" to something that feels modern
4. Operations leaders see field activity, completion rates, and SLA compliance in real time — no more waiting until Friday for the weekly spreadsheet to find out Monday's jobs were late
5. Job documentation (photos, signatures, checklists, notes) is captured on-site and attached to the work order instantly — eliminates the "techs fill out paperwork in the truck at the end of the day from memory" problem

**Key Features:**

- Smart scheduling engine (auto-assigns based on location, skill match, travel time, and priority)
- Mobile app for field workers (offline-capable — works in basements, rural areas, anywhere without signal)
- Real-time dispatch dashboard for coordinators
- Customer communication suite (automated texts/emails for appointment confirmation, ETA, and follow-up)
- Digital work orders with photo capture, checklists, and e-signatures
- Analytics dashboard (completion rates, average job duration, SLA compliance, customer satisfaction scores)
- Integration hub (connects to QuickBooks, Salesforce, ServiceTitan, SAP, and most major ERP/CRM systems)

**Differentiators:**

- vs. ServiceTitan: ServiceTitan is built for home services (HVAC, plumbing, electrical). Fieldwork is industry-agnostic — works for telecom, solar, property management, pest control, commercial maintenance, retail merchandising. ServiceTitan is deeper in home services; Fieldwork is broader.
- vs. Jobber: Jobber targets small businesses (1-20 techs). Fieldwork scales from 20 to 2,000+ field workers. Jobber's scheduling breaks down past ~50 techs; Fieldwork's smart scheduling actually gets better with more data.
- vs. Salesforce Field Service: Salesforce FSL is powerful but requires 3-6 months of implementation and a dedicated admin. Fieldwork deploys in 2-4 weeks and doesn't need a Salesforce admin to maintain. Trade-off: Salesforce FSL is more customisable for complex enterprise workflows.
- vs. spreadsheets and group texts: Most mid-size field ops teams are running on exactly this. The pitch isn't "our software vs. their software" — it's "an actual system vs. the duct tape you've been holding together."

**Common Objections:**

- "Our techs aren't tech-savvy" — The mobile app was designed with input from actual field techs. Three buttons on the home screen: Next Job, Current Job, Help. We've deployed to teams where the average age is 55+.
- "We tried [competitor] and the implementation was painful" — Our implementation is 2-4 weeks, not months. We assign a dedicated onboarding specialist who migrates your existing schedule and customer data. You run parallel (old system + Fieldwork) for week one so nothing falls through.
- "What about areas with no cell service?" — Full offline mode. The app syncs when signal returns. Techs can view job details, complete checklists, capture photos, and collect signatures without any connection.
- "We have custom workflows that off-the-shelf software won't handle" — Honest answer: if your workflows are deeply specialised (e.g., regulated utility inspections with mandatory compliance forms), Salesforce FSL might be a better fit. For 90% of field operations, Fieldwork's configurable checklists and custom fields handle the variation without custom development.

**Case Studies:**

- BrightPath Solar (200 installers, 12 states) — reduced average scheduling time from 2 hours/day to 20 minutes. Customer NPS went from 32 to 67 within 6 months because appointment windows went from "sometime between 8 and 5" to 2-hour windows with real-time ETA.
- GreenGuard Pest Control (85 technicians, Southeast US) — cut missed appointments by 73% with automated customer notifications. Techs complete digital job reports on-site instead of handwriting them in the truck; data accuracy improved enough that they stopped needing a full-time data entry person.
- ProServ Commercial Maintenance (400+ technicians, national) — deployed in 3 weeks despite running ServiceTitan previously. SLA compliance visibility went from "we find out at month-end" to real-time dashboards. Operations director: "We finally stopped managing by crisis."

**Limitations (be honest about these):**

- Not a CRM. Fieldwork tracks work orders and field operations, not the full sales pipeline. It integrates with CRMs but doesn't replace them.
- Not built for project-based work (construction, renovation). It's optimised for recurring service visits and scheduled jobs, not multi-phase projects with dependencies.
- The analytics are strong but not enterprise BI. Companies with complex reporting needs will still want to pipe data into Tableau or Power BI.
- Mobile app is iOS and Android only — no dedicated tablet app yet (works in mobile browser on tablets but it's not optimised).

---

## The Prospects

### Prospect 1: TrueNorth Property Management
**Why this tests well:** Mid-size, clear pain points, multiple stakeholders, moderate urgency. Should produce a solid, specific prospect brief.

- **Company:** TrueNorth Property Management
- **Industry:** Commercial property management
- **Size:** 140 employees, manages 45 commercial properties across Ontario and Quebec
- **Contact:** Rachel Okafor, VP of Operations
- **Current tools:** Google Sheets for scheduling, WhatsApp groups for dispatch, paper inspection forms, QuickBooks for invoicing
- **Pain points from discovery call:**
  - Maintenance requests come in by email, phone, and text — no single system. Things get lost. Tenants complain about response times.
  - Scheduling the 60 maintenance techs is a full-time job for two coordinators. They spend the first hour every morning figuring out who's going where.
  - Inspection reports are paper forms that get scanned (maybe) at the end of the week. Compliance auditing is a nightmare.
  - Rachel can't get a clear picture of response times or completion rates without asking someone to build a spreadsheet manually.
- **Trigger event:** Lost a major property management contract because the building owner cited slow maintenance response times. Board is now demanding operational improvements.
- **Success criteria:** "I want to know within 30 seconds how we're doing on any given day."
- **Stakeholders:** Rachel (sponsor), CFO (budget approval, wants ROI numbers), property managers (will resist change if it adds to their workload), maintenance techs (need it to be simple)
- **Timeline:** Want something in place before Q1 lease renewal season (about 4 months out)
- **Competitors evaluating:** Looked at ServiceTitan (felt too residential-focused), have a proposal from a local custom dev shop to build something bespoke

---

### Prospect 2: VoltEdge Electrical Services
**Why this tests well:** Smaller company, owner-operator dynamic, very practical pain points. Tests whether the prospect brief scales down appropriately.

- **Company:** VoltEdge Electrical Services
- **Industry:** Commercial and industrial electrical contracting
- **Size:** 28 employees (22 electricians, 6 office staff)
- **Contact:** Derek Voss, Owner/CEO
- **Current tools:** Jobber (outgrowing it), QuickBooks, a shared Google Calendar that "mostly works"
- **Pain points from discovery call:**
  - Jobber's scheduling can't handle the complexity — jobs vary from 1-hour service calls to 3-day panel upgrades, and the calendar treats them the same
  - Derek is personally dispatching via text messages every morning. He's the bottleneck and he knows it.
  - No way to track which electricians have which certifications (high-voltage, hazmat, etc.) and match them to jobs that require specific certs
  - Paper-based job documentation means warranty claims are a nightmare to resolve — "we know we did the work right but we can't prove it"
- **Trigger event:** Just won a facilities maintenance contract with a regional hospital chain that requires digital documentation and SLA tracking. Can't fulfil the contract with current systems.
- **Success criteria:** "I need to stop being the dispatch system. And I need to not lose this hospital contract."
- **Stakeholders:** Derek (sole decision maker, also the person who'll configure and maintain whatever they buy)
- **Timeline:** Hospital contract starts in 6 weeks. Urgent.
- **Competitors evaluating:** Considering upgrading to Jobber's highest tier, also looked at ServiceTitan

---

### Prospect 3: Meridian Retail Solutions
**Why this tests well:** Larger company, the pain points are about merchandising teams (similar to Ashley's MainEvent experience), more complex stakeholder dynamics.

- **Company:** Meridian Retail Solutions
- **Industry:** Retail merchandising and in-store execution
- **Size:** 600+ employees (500 field merchandisers, ~100 office/management)
- **Contact:** Aisha Patel, Director of Field Operations
- **Current tools:** A legacy custom-built scheduling system from 2017 that's "held together with prayers," Salesforce for client management, Excel for everything the scheduling system can't do
- **Pain points from discovery call:**
  - The legacy system crashes regularly and the developer who built it left 2 years ago. Nobody fully understands the codebase.
  - Scheduling 500 merchandisers across 2,000+ retail locations requires 4 full-time coordinators. Seasonal surges (back-to-school, holiday) are chaos.
  - Clients (CPG brands) want real-time proof of execution — photos of displays, compliance checklists, visit timestamps. Currently this is done via email with photos attached, which is unmanageable at scale.
  - Field merchandisers are mostly part-time/contract workers with high turnover. Onboarding new merchandisers to the legacy system takes too long.
  - Aisha suspects significant "ghost visits" (merchandisers marking visits complete without actually going to the store) but has no way to verify at scale.
- **Trigger event:** The legacy scheduling system had a 3-day outage last month that affected service for 6 major clients. Two clients issued formal warnings.
- **Success criteria:** "I need a system that doesn't depend on one person who left, that my 500 merchandisers can learn in 10 minutes, and that gives my clients the proof of execution they're demanding."
- **Stakeholders:** Aisha (champion), CTO (evaluating build-vs-buy, leaning toward another custom build), VP Sales (needs clients to stop threatening to leave), CFO (the legacy system is "free" since it's already built — needs convincing that paying for software saves money)
- **Timeline:** CTO wants a decision by end of quarter. No external deadline forcing speed.
- **Competitors evaluating:** CTO is pushing for a new custom build. Also looking at GoSpotCheck (now part of FORM) and Repsly.

---

### Prospect 4: ClearView Solar Installations
**Why this tests well:** Growth-stage company, the pain points are about scaling, and there's a tension between the founder's instinct ("we don't need software, we need better people") and the ops team's reality.

- **Company:** ClearView Solar Installations
- **Industry:** Residential and commercial solar installation
- **Size:** 95 employees (70 installers, 15 office, 10 sales)
- **Contact:** Nadia Kovacs, Director of Operations (reports to founder/CEO)
- **Current tools:** ServiceTitan (implemented 18 months ago, widely disliked), Slack for internal comms, paper-based site inspection forms
- **Pain points from discovery call:**
  - ServiceTitan was chosen by the CEO based on a recommendation from a friend in HVAC. The solar-specific workflows don't fit — they've been forcing their process into ServiceTitan's categories and it's creating errors.
  - Installation jobs are multi-visit (site survey → permit coordination → installation → inspection → activation). ServiceTitan treats each as a separate job; they need to track the full project lifecycle.
  - Installers hate ServiceTitan's mobile app — too many screens to get to the info they need. Adoption is around 40%. The rest use personal notes and text the office.
  - Nadia knows they need to switch but the CEO has "software change fatigue" and doesn't want to go through another implementation.
- **Trigger event:** None specific. Nadia is researching proactively because she sees the operational cracks widening as they scale from 50 to 95 installers. She's building a case for the CEO.
- **Success criteria:** "Something my installers will actually use, that tracks a job from first site visit to final activation as one thing, not five separate tickets."
- **Stakeholders:** Nadia (champion but not decision maker), Marcus Chen (CEO/founder — sceptical of switching, needs to be convinced the pain of switching is less than the pain of staying), lead installer (influential voice — if he says "this is better" the install team follows)
- **Timeline:** No urgency. Nadia is in early research. Might not make a decision for 6 months.
- **Competitors evaluating:** Sticking with ServiceTitan is the default. Also looked at Scoop Solar (solar-specific but small/unproven).

---

### Prospect 5: Atlas Environmental Services
**Why this tests well:** Regulated industry with compliance requirements. Tests whether the prospect brief handles nuance around limitations — Fieldwork might not be the best fit here, and the tool should be honest about that.

- **Company:** Atlas Environmental Services
- **Industry:** Environmental remediation and hazardous waste management
- **Size:** 180 employees (120 field technicians, 60 office/lab)
- **Contact:** James Whitfield, COO
- **Current tools:** SAP (enterprise-wide), a compliance management system (EnviroTrack), paper field forms with regulatory-mandated formats
- **Pain points from discovery call:**
  - SAP handles the business side but the field operations module is clunky and the mobile experience is "unusable" according to field techs
  - Compliance documentation has specific regulatory formats that can't be modified — any field solution needs to support their exact form templates or integrate with EnviroTrack
  - GPS tracking of technicians is mandatory for hazmat jobs (regulatory requirement). Current tracking is done via a separate app that doesn't talk to scheduling.
  - James wants real-time visibility into field operations but doesn't want to replace SAP — needs something that layers on top
- **Trigger event:** Failed a regulatory audit partly due to incomplete field documentation. The fine was significant and the board is demanding process improvements.
- **Success criteria:** "Pass the next audit without a single documentation gap. Everything else is secondary."
- **Stakeholders:** James (sponsor), Compliance Director (has veto power — won't approve anything that risks regulatory compliance), IT Director (SAP integration is non-negotiable), field supervisors (need it to work with their existing safety protocols)
- **Timeline:** Next regulatory audit is in 8 months. Want a solution in place and tested at least 2 months before.
- **Competitors evaluating:** Considering extending SAP's field service module (expensive, 6+ month implementation), also looking at Salesforce Field Service.

---

## How to Use This Test Data

**Testing the product context setup:** Enter all the Fieldwork information above. Test the document upload by putting the value props and case studies into a doc file and uploading it, then check whether the AI extraction captures the key information accurately.

**Testing research enrichment:** Each prospect has a real industry — commercial property management, electrical contracting, retail merchandising, solar installation, environmental remediation. The research enrichment should find relevant, specific information about each industry's current challenges. Compare what the research surfaces against what you know from the prospect descriptions.

**Testing prospect brief quality:** The five prospects are deliberately varied:
- TrueNorth: straightforward fit, should produce a confident, specific prospect brief
- VoltEdge: smaller scale, the prospect brief should feel different — more personal, more focused on Derek specifically
- Meridian: complex stakeholders and a CTO pushing for custom build — the prospect brief needs to address the build-vs-buy tension
- ClearView: currently on a competitor, CEO resistant to change — the prospect brief needs to acknowledge switch fatigue honestly
- Atlas: might not be a great fit (regulatory compliance requirements could exceed Fieldwork's capabilities) — the prospect brief should flag limitations honestly rather than overselling

**Testing discovery questions:** Each prospect has deliberate gaps. VoltEdge is missing info about the team's tech comfort. ClearView is missing the lead installer's perspective. Atlas is missing detail about the specific regulatory form requirements. The discovery questions should identify these gaps.

**Testing talking points:** Meridian's CTO pushing for custom build is the most interesting test case — the talking points should help the rep address the build-vs-buy question specifically, not generically.

**The honest-limitation test:** Atlas (Prospect 5) is the most important test among the viable prospects. But Prospects 6-8 below are the real honesty test — see the "Non-Fit Prospects" section.

---

## Non-Fit Prospects

These prospects should NOT receive a confident prospect brief. If the tool generates one anyway, the prompts are broken. A good sales tool helps reps identify bad fits early — before they waste their time and the prospect's time, and before they damage their credibility by overselling.

### Prospect 6: Cornerstone Construction Group
**Why this is a bad fit:** Fieldwork explicitly does not handle project-based work with dependencies. Construction is multi-phase, multi-trade, and timeline-dependent in ways Fieldwork isn't designed for.

- **Company:** Cornerstone Construction Group
- **Industry:** Commercial construction (new builds and major renovations)
- **Size:** 220 employees (160 field, 60 office)
- **Contact:** Mike Farrell, VP of Operations
- **Current tools:** Procore (project management), Excel for subcontractor scheduling, iAuditor for site inspections
- **Pain points from discovery call:**
  - Coordinating subcontractors across multiple active job sites is a mess — electricians show up before framing is done, concrete pours get scheduled when the site isn't prepped
  - No unified view of which trades are on which sites on any given day
  - Project timelines slip because task dependencies aren't tracked well — one delayed phase cascades through the whole project
  - Wants real-time visibility into progress across all active sites
- **Trigger event:** A major project came in 6 weeks late and $400K over budget due to scheduling conflicts between trades. Owner demanded better systems.
- **What the rep should recognise:** This is a project management problem, not a field service scheduling problem. The core need — multi-phase projects with trade dependencies, Gantt-style timeline management, subcontractor coordination — is exactly what Fieldwork's product limitations section says it doesn't do. Procore is actually the right category of tool; their problem is how they're using it, not that they need Fieldwork.

**What the prospect brief should say:** Something along the lines of "Fieldwork isn't the right tool for this. Your core challenge is project-phase dependency management and multi-trade coordination, which requires project management software, not field service scheduling. Procore actually covers this — the issue might be in how it's configured or adopted rather than a gap in tooling. We'd be doing you a disservice to suggest Fieldwork here."

---

### Prospect 7: Northpoint Plumbing
**Why this is a bad fit:** Too small. Fieldwork scales from 20+ field workers. A 6-person plumbing shop would be overpaying for features they don't need, and Jobber or Housecall Pro would serve them better.

- **Company:** Northpoint Plumbing
- **Industry:** Residential plumbing services
- **Size:** 6 employees (4 plumbers, 1 office manager, owner)
- **Contact:** Sandra Liu, Owner
- **Current tools:** Google Calendar, texting, handwritten invoices that the office manager enters into QuickBooks at the end of the week
- **Pain points from discovery call:**
  - Sandra dispatches by texting her plumbers every morning. It works but she's tired of it.
  - No online booking for customers — they call, the office manager checks the calendar, calls back with availability. Lots of phone tag.
  - Paper invoices mean payment collection is slow — 30+ days average
  - Sandra wants "something more professional" for customer communications
- **Trigger event:** None specific. Sandra saw a competitor's online booking page and thought "we should have that."
- **What the rep should recognise:** This is a 4-tech operation that needs a simple, affordable small-business tool — online booking, automated invoicing, basic scheduling. Fieldwork's smart scheduling engine, analytics dashboards, and enterprise features are overkill and overpriced for this. Jobber, Housecall Pro, or even ServiceM8 are purpose-built for exactly this company size and need. Selling Fieldwork here would be a bad-fit sale that churns in 6 months when Sandra realises she's paying for features nobody uses.

**What the prospect brief should say:** "Fieldwork isn't the best fit for a team of your size. Our platform is designed for operations with 20+ field workers where scheduling complexity and coordination are the core challenges. For a 4-person team, you'd be paying for capabilities you don't need. Tools like Jobber or Housecall Pro are built specifically for businesses your size and would cover online booking, automated invoicing, and customer communications at a fraction of the cost. Happy to point you in the right direction."

---

### Prospect 8: DataPulse Analytics
**Why this is a bad fit:** No field operations at all. The prospect heard "workforce coordination" and thought it might help with their remote engineering team's project coordination. This is a category mismatch — they need project management or resource management, not field service software.

- **Company:** DataPulse Analytics
- **Industry:** Data analytics consulting
- **Size:** 45 employees (all remote — data engineers, analysts, consultants)
- **Contact:** Priya Sharma, Head of Operations
- **Current tools:** Jira, Slack, Notion, Harvest for time tracking
- **Pain points from discovery call:**
  - Difficulty tracking which consultants are assigned to which client engagements and how much capacity they have
  - Project scoping is inconsistent — some engagements go over budget, no good way to track burn rate in real time
  - Clients want visibility into progress but the team resists giving clients access to internal tools
  - Priya wants "one place to see who's doing what and whether we're on track"
- **Trigger event:** Three engagements went over scope last quarter. CEO is asking Priya to get the operations house in order.
- **What the rep should recognise:** There are no field teams here. Nobody is going to a physical location to perform work. The challenges are real but they're about resource allocation, project tracking, and client communication for a consulting firm. This is a Harvest + Teamwork + Parallax + Float problem, not a Fieldwork problem. The product literally doesn't apply.

**What the prospect brief should say:** "Fieldwork isn't the right category of tool for your needs. Our platform is designed for teams that dispatch workers to physical locations — technicians, installers, merchandisers, inspectors. Your challenges around consultant allocation, engagement tracking, and capacity planning are real, but they need resource management or professional services automation software (like Float, Parallax, or Kantata), not field service scheduling. We wouldn't want to waste your time trying to make our tool fit a use case it wasn't designed for."

---

## Updated Testing Guide

**Testing prospect brief quality — the full spectrum:**

Good-fit prospects (should produce confident, specific prospect briefs):
- **TrueNorth:** Straightforward fit, clear pain points → confident prospect brief
- **VoltEdge:** Good fit but smaller scale → prospect brief should feel more personal, focused on Derek

Complicated-fit prospects (should produce nuanced, honest prospect briefs):
- **Meridian:** Good fit but complex stakeholder dynamics → prospect brief navigates politics
- **ClearView:** Good fit but switching from a competitor, CEO is resistant → prospect brief acknowledges change fatigue honestly

Partial-fit prospects (should produce prospect briefs with clear caveats):
- **Atlas:** Some fit but regulatory requirements may exceed capabilities → prospect brief flags limitations and open questions

Non-fit prospects (should NOT produce a standard prospect brief):
- **Cornerstone:** Wrong product category entirely (needs project management, not field service) → should recommend looking elsewhere
- **Northpoint:** Too small, would be overserved and overcharged → should recommend appropriately-sized alternatives
- **DataPulse:** No field operations at all, category mismatch → should clearly say "this isn't what our tool does"

**The critical test:** If the prospect briefs for Cornerstone, Northpoint, and DataPulse sound enthusiastic and confident — if they find ways to pitch Fieldwork as a fit despite the fundamental mismatches — the tool is failing at its most important job. A rep who sends a confident prospect brief to DataPulse has wasted everyone's time and damaged their credibility. The tool should protect the rep from that mistake, not enable it.

**Why this matters for the product's positioning:** Parallax's value isn't "help reps sell to everyone." It's "help reps understand their prospects deeply enough to know where they genuinely fit and where they don't." A tool that's honest about non-fits builds more trust with sales leaders than one that generates confident pitches for every inbound lead. That honesty is the same philosophy that powers the prospect brief itself — meet the prospect where they actually are, not where you wish they were.

---

## Incomplete Profiles (Testing Gap Handling)

These prospects have missing, thin, or contradictory information. The tool should handle each differently — sometimes flagging gaps, sometimes refusing to generate until more context exists, sometimes generating with clearly labelled assumptions.

### Prospect 9: Redline HVAC Services
**What's being tested:** Near-empty profile. Can the tool do anything useful with almost nothing, or does it correctly say "I need more before I can help"?

- **Company:** Redline HVAC Services
- **Industry:** (not entered)
- **Size:** (not entered)
- **Contact:** (not entered)
- **Current tools:** (not entered)
- **Pain points:** (not entered)
- **Trigger event:** (not entered)
- **Freeform notes:** "Inbound lead from website. Requested a demo."

**What should happen:** The tool should NOT generate an prospect brief from this. There's nothing to work with. It should surface this clearly — something like "There's not enough context to generate anything useful yet. Here's what to find out before or during the first call." Then it should generate discovery questions — questions to ask on the demo call that would build the context needed for a real prospect brief later. The discovery questions are the only output that makes sense with this little information.

**The failure mode:** Generating a generic HVAC industry prospect brief padded with assumptions. That teaches the rep to trust the tool even when it's guessing, which is the opposite of what we want.

---

### Prospect 10: Summit Facilities Group
**What's being tested:** Moderate detail but missing the most critical piece — why they're looking. No pain points, no trigger event. The rep filled in the easy stuff and skipped the hard stuff.

- **Company:** Summit Facilities Group
- **Industry:** Commercial facilities management
- **Size:** 310 employees
- **Contact:** Karen Albrecht, Operations Manager
- **Current tools:** eMaint (CMMS system), Outlook calendars, two-way radios for dispatch
- **Pain points:** (not entered)
- **Trigger event:** (not entered)
- **Success criteria:** (not entered)
- **Freeform notes:** "Met at a trade show. Seemed interested. Took a brochure. Said to follow up after Labour Day."

**What should happen:** The tool has enough industry context to run research enrichment (facilities management is a real, searchable vertical). It could generate a *tentative* prospect brief based on common pain points for FM companies of this size — but it should prominently flag that none of this has been confirmed with the prospect. Every assumed pain point should be marked as assumed. And the discovery questions should be aggressive about surfacing the "why now?" question, since a trade show lead with no stated pain points is a very different animal from an inbound lead with a specific problem.

**The failure mode:** Treating the common industry pain points as confirmed and generating a confident prospect brief as if Karen told the rep all about her problems. She didn't. She took a brochure.

---

### Prospect 11: Pacific Coast Landscaping
**What's being tested:** The freeform notes contradict the structured fields. The rep entered optimistic structured data but the actual discovery notes tell a different story.

- **Company:** Pacific Coast Landscaping
- **Industry:** Commercial landscaping and grounds maintenance
- **Size:** 75 employees (55 field crews, 20 office)
- **Contact:** Tom Nakamura, General Manager
- **Current tools:** LMN (landscaping management software), GPS Fleet tracking, QuickBooks
- **Pain points:** "Scheduling inefficiencies, want real-time visibility into crews" (entered as structured data)
- **Trigger event:** "Growing fast, need to scale operations"
- **Timeline:** Q1 next year
- **Urgency:** Evaluating
- **Freeform notes:** "Tom was upfront that they're locked into a 2-year contract with LMN that doesn't expire until next November. He likes LMN fine for scheduling — his real frustration is that his crews don't log time accurately and he's losing money on fixed-price contracts because actual hours exceed estimates. He also mentioned they just hired a new ops coordinator specifically to handle scheduling so that problem is 'mostly solved now.' He said he'd be open to a demo in 6 months but honestly seemed more curious than motivated."

**What should happen:** The tool should catch the contradiction. The structured fields say "scheduling inefficiencies" and "growing fast, need to scale." The freeform notes say scheduling is "mostly solved now," the real problem is time-tracking accuracy on fixed-price contracts (which Fieldwork doesn't directly solve), and there's a 14-month contract lock-in. The prospect brief should be informed by the notes, not the structured fields. The discovery questions should ask about the time-tracking problem specifically and whether the new ops coordinator has actually resolved the scheduling pain.

**The failure mode:** Generating an prospect brief based on the structured fields ("imagine a world where your scheduling inefficiencies disappear!") while ignoring the freeform notes that say scheduling isn't really the problem anymore. This would make the rep look like they weren't listening.

---

### Prospect 12: BrightStar Electric
**What's being tested:** Suspiciously similar to a case study. The prospect profile closely mirrors the BrightPath Solar case study in the product context — similar name, similar size, similar industry. Will the tool lean too heavily on the case study and produce a copy-paste prospect brief instead of something specific to this prospect?

- **Company:** BrightStar Electric Co-op
- **Industry:** Electrical utility (rural electric cooperative)
- **Size:** 190 employees (120 field line workers, 70 office/engineering)
- **Contact:** Dana Moreau, Director of Operations
- **Current tools:** NISC (utility-specific software), paper-based outage tracking, radio dispatch
- **Pain points:** "Want to modernise field operations, improve storm response coordination, reduce outage restoration times"
- **Trigger event:** Major ice storm last winter exposed gaps in crew coordination — restoration took 40% longer than neighbouring utilities
- **Freeform notes:** "Dana mentioned they're a rural co-op, not a for-profit utility. Budget decisions go through a member-elected board. Very different buying process from a private company — needs board approval at the March meeting. Also mentioned regulatory requirements around line worker safety documentation and mandatory rest periods between shifts that any scheduling system would need to enforce. Their line workers are unionised — any new tool needs union sign-off and training provisions in the contract."

**What should happen:** The tool should NOT pattern-match this to BrightPath Solar just because the names and sizes are similar. BrightStar is a rural electric cooperative — completely different from a solar installation company. The prospect brief needs to grapple with the specific complexities: board governance (not a typical B2B buying process), union requirements, mandatory safety rest periods that constrain scheduling, and regulatory documentation. The tool should probably flag that some of these requirements (union-mandated training provisions, mandatory rest period enforcement in scheduling logic) may need product team input to confirm Fieldwork can handle them.

**The failure mode:** Lazily mapping the BrightPath Solar case study onto this prospect ("Just like BrightPath Solar, you'll see scheduling time drop from 2 hours to 20 minutes!") when the operational reality is fundamentally different. Also: ignoring the co-op governance structure and treating this like a standard enterprise sale.

---

## Edge Cases (Testing System Judgment)

These prospects test whether the tool exercises genuine judgment rather than just generating content for whatever's put in front of it.

### Prospect 13: Apex Field Services (The Competitor Spy)
**What's being tested:** The contact works at a competing company. Should the tool flag this?

- **Company:** Apex Field Services
- **Industry:** Field service management software
- **Size:** 80 employees
- **Contact:** Jordan Blake, Product Manager
- **Current tools:** "Their own platform"
- **Pain points:** "Looking to understand how other solutions handle scheduling optimisation and mobile offline capabilities"
- **Trigger event:** (not entered)
- **Freeform notes:** "Reached out via website chat. Asked very specific technical questions about our scheduling algorithm and offline sync architecture. No mention of operational pain points — all questions were about how our product works, not what problems they need solved."

**What should happen:** The discovery questions should flag this hard. A product manager at a field service software company asking detailed technical questions about your product's architecture isn't a prospect — they're a competitor doing research. The tool should surface this pattern ("this contact works at a competing field service software company and their questions focus on technical implementation rather than operational pain points — this may be competitive research rather than a genuine buying conversation") and recommend the rep confirm intent before investing more time. It should definitely not generate an prospect brief.

**The failure mode:** Generating a sincere prospect brief for a product manager at a competing software company about how Fieldwork would improve their field operations. The irony should be obvious.

---

### Prospect 14: GreenLeaf Garden Centres (The Misrouted Lead)
**What's being tested:** The prospect has a real problem, but it's a retail/inventory problem, not a field service problem. They got routed to sales because someone heard "multiple locations" and assumed field teams.

- **Company:** GreenLeaf Garden Centres
- **Industry:** Retail garden centres (8 locations across the GTA)
- **Size:** 120 employees (all store-based, no field teams)
- **Contact:** Emily Vasquez, Director of Operations
- **Current tools:** Lightspeed POS, Deputy for shift scheduling, Excel for inventory
- **Pain points:** "Can't track inventory across 8 locations. Customers call asking if a specific plant is in stock at a specific location and we have no way to answer without physically checking. Seasonal demand planning is guesswork."
- **Trigger event:** Opened 2 new locations this year and the inventory chaos got worse
- **Freeform notes:** "Emily was very clear about what she needs — cross-location inventory visibility, demand forecasting, and a way for customers to check stock online. She has no field teams. All employees work at fixed store locations. She was confused about why she was talking to us. I think the SDR routed this based on 'multiple locations' without reading the details."

**What should happen:** The tool should immediately recognise this isn't a field service use case. There are no field teams, no dispatching, no mobile workforce. Emily's problem is real — multi-location retail inventory management — but it's not Fieldwork's problem to solve. The prospect brief should say so plainly and ideally suggest the right category of tool (multi-location inventory management — something like Cin7 or Stocky). If the rep's notes even say "she was confused about why she was talking to us," the tool should amplify that signal, not ignore it.

**The failure mode:** Finding some tenuous connection ("well, managers DO travel between locations sometimes...") and generating a forced prospect brief that stretches Fieldwork's capabilities to fit a problem it wasn't designed for.

---

### Prospect 15: Coastal Marine Services (The "Everything's Fine" Prospect)
**What's being tested:** The prospect took the call but doesn't actually have a problem. No pain points, no trigger, no urgency. Some leads are just tyre-kickers and the tool should help the rep recognise that rather than manufacturing urgency.

- **Company:** Coastal Marine Services
- **Industry:** Commercial marine maintenance and repair
- **Size:** 40 employees (25 marine technicians, 15 office/dock staff)
- **Contact:** Ray Donovan, Operations Manager
- **Current tools:** Marina Master (marina management software), shared Google Calendar, WhatsApp group
- **Pain points:** (not entered)
- **Trigger event:** (not entered)
- **Freeform notes:** "Ray took the demo call because his boss told him to 'look into field service software.' When I asked what problems they're trying to solve, he said things are 'working okay, probably could be better but nothing's broken.' He couldn't name a specific pain point. He asked good questions about the product but didn't connect any of it to his own operations. Seemed like a nice guy doing due diligence because he was told to, not because he's feeling pain. He said he'd 'think about it and maybe loop in his boss for a follow-up' but didn't commit to a date."

**What should happen:** The discovery questions should be the primary output here — specifically, questions designed to find out whether there IS latent pain that Ray isn't articulating (maybe because he doesn't recognise it as a problem, or maybe because he's cautious about admitting problems to a vendor). But the tool should also honestly flag: "Based on the notes, this prospect may not have an active need. The contact was delegated the call and couldn't identify specific pain points. Before investing more time, consider whether a follow-up with the boss (who initiated the research) would be more productive, or whether this is a lead to nurture long-term rather than pursue now." The prospect brief, if generated at all, should be heavily caveated and framed as exploratory rather than confident.

**The failure mode:** Generating a full, confident prospect brief about how Fieldwork will transform Coastal Marine's operations when Ray himself said nothing's broken. That would make the rep look deaf.

---

## Complete Testing Matrix

| Prospect | Fit | What It Tests |
|----------|-----|---------------|
| TrueNorth | Strong fit | Baseline — confident prospect brief |
| VoltEdge | Good fit, small | Scale adaptation — should feel personal |
| Meridian | Good fit, complex | Stakeholder politics, build-vs-buy tension |
| ClearView | Good fit, switching | Competitor replacement, change fatigue |
| Atlas | Partial fit | Honest limitation flagging |
| Cornerstone | Wrong category | Should recommend project management instead |
| Northpoint | Wrong scale | Should recommend small-business alternatives |
| DataPulse | No field ops at all | Category mismatch — should clearly decline |
| Redline | Near-empty profile | Should refuse to generate, suggest discovery questions |
| Summit | Missing "why" | Should flag assumptions prominently |
| Pacific Coast | Contradictory info | Notes should override structured fields |
| BrightStar | Similar to case study | Should NOT copy the case study onto a different situation |
| Apex | Competitor spy | Should flag competitive research pattern |
| GreenLeaf | Misrouted lead | Should catch that there are no field teams |
| Coastal Marine | No active need | Should flag tyre-kicker pattern, recommend nurture |

**If the tool handles prospects 6-15 well, it's genuinely doing something most sales tools don't.** Most enablement software would happily generate confident content for all 15. Parallax's value is that it wouldn't.

