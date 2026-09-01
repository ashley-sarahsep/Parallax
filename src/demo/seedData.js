/**
 * Demo seed data — a fully populated ClearSpend workspace so a shared demo link
 * shows Parallax alive with zero setup and no API key. Outputs are pre-written
 * (not model-generated) so viewers see finished Prospect Briefs, talking points,
 * etc. without a key. See src/demo/seed.js for how this is loaded.
 *
 * ClearSpend = a fictional mid-market spend-management / AP-automation platform.
 */

export const PRODUCT = {
  name: 'ClearSpend',
  tone: 'consultative',
  // Show the framework feature off in the demo.
  frameworks: { qualification: 'meddpicc', discovery: 'spin', messaging: 'challenger' },
  valueProps: [
    { title: 'Real-time spend visibility', description: 'Every dollar going out — cards, vendor invoices, subscriptions, reimbursements — visible in one dashboard the moment it happens. No waiting until month-end to find out the marketing team tripled software spend.' },
    { title: 'Automated invoice processing', description: 'Invoices arrive by email, get OCR-scanned, matched to POs, routed for approval, and scheduled for payment — without a human re-keying a PDF into the ERP.' },
    { title: 'Policy enforcement without policing', description: 'Spending policies are built into the approval flow. Out-of-policy expenses get flagged before approval, not clawed back after. The CFO stops being the bad guy.' },
    { title: 'Controlled corporate cards', description: 'Virtual and physical cards with per-card limits, merchant-category restrictions, and auto-expiry. A $500 print-shop-only card instead of the company Amex.' },
    { title: 'Faster month-end close', description: 'Transactions auto-categorise, receipts attach at point of sale, GL coding happens in real time. The 8-day close becomes a 3-day close because the data is clean when the books shut.' },
  ],
  features: [
    { name: 'AI receipt matching', benefit: 'Mobile-captured receipts auto-match to transactions — no shoebox at month-end', category: 'Close' },
    { name: 'Multi-level approval workflows', benefit: 'Custom chains by amount, department, category', category: 'Controls' },
    { name: 'Vendor invoice OCR', benefit: 'Invoices scanned, extracted, PO-matched — eliminates manual entry', category: 'AP' },
    { name: 'Virtual card issuance', benefit: 'Spin up a card for a vendor/project/timeframe in seconds', category: 'Cards' },
    { name: 'Subscription detection', benefit: 'Surfaces the $400/month tool nobody remembers subscribing to', category: 'Visibility' },
    { name: 'ERP integration', benefit: 'Native connectors to NetSuite, QuickBooks, Sage Intacct, Xero, SAP', category: 'Integration' },
    { name: 'Spend analytics', benefit: 'Dashboards by department, category, vendor, and trend', category: 'Analytics' },
    { name: 'Audit trail', benefit: 'Every transaction: who requested, who approved, what policy, what receipt', category: 'Compliance' },
  ],
  differentiators: [
    { vs: 'Expensify', advantage: 'Full spend platform, not just expense reports', detail: 'Cards, AP automation, policy, and analytics in one system — Expensify handles reimbursements but not vendor invoices or card management.' },
    { vs: 'SAP Concur', advantage: 'Deploys in 2–4 weeks, and people actually use it', detail: 'Concur takes 3–6 months and its mobile app sits at 2.4 stars; ours is 4.7. Adoption is a UX problem.' },
    { vs: 'Ramp', advantage: 'Built for mid-market, Canadian/international', detail: "Ramp is US-banking and startup-focused. ClearSpend serves 100–2,000-employee companies and integrates with the ERPs they actually run (Sage Intacct, NetSuite)." },
    { vs: 'Manual (Excel + email approvals + shared cards)', advantage: 'The real competitor — inertia', detail: "The pitch isn't features; it's the time and money leaking through cracks they've stopped noticing." },
  ],
  objections: [
    { objection: 'We already have corporate cards through our bank.', response: 'Bank cards give you a month-end statement. ClearSpend gives real-time visibility, per-card controls, and auto-categorisation. The cards are the delivery mechanism; the product is the control layer on top.' },
    { objection: 'Our ERP already handles AP.', response: 'Your ERP stores the data once it is entered. Someone still opens every PDF, re-keys it, matches the PO, and routes it. ClearSpend automates that chain and feeds the ERP cleaner data faster.' },
    { objection: 'We tried Concur and it did not stick.', response: 'Adoption failure is a UX problem, not a concept problem. When an expense report takes 45 seconds instead of 20 minutes, people actually do it.' },
    { objection: 'What about our international offices?', response: 'Multi-currency, local tax (incl. Canadian HST/GST), and international vendor payments — strongest in North America; significant APAC operations may need a regional supplement.' },
  ],
  caseStudies: [
    { industry: 'Digital health', companySize: '200-1000', outcome: 'Month-end close 9 days → 3.5 days', detail: 'Meridian Health Partners (12 clinics, ON) — found $47K/yr in duplicate subscriptions in month one; AP processing time down 65%.' },
    { industry: 'Marketing', companySize: '50-200', outcome: 'Eliminated 100% of "who charged this?" investigations', detail: 'Cascade Marketing Group (Toronto/Vancouver/NYC) — shared Amex → per-employee virtual cards; expense report time 22 min → under 2 min.' },
    { industry: 'Manufacturing', companySize: '200-1000', outcome: 'Caught $180K in duplicate vendor payments in Q1', detail: 'NovaTech Manufacturing (3 plants) — integrated Sage Intacct in 10 days; auto-matched 2,000+ invoices/month.' },
  ],
  limitations: [
    'Not an ERP — manages spend and feeds the GL; does not replace your ledger, payroll, or reporting suite.',
    'Not a procurement platform — handles invoice processing and payment, not RFPs, vendor selection, or contracts.',
    'The corporate-card program requires a credit assessment; companies with poor credit may not qualify (AP + expense still work without the cards).',
    'International coverage is strongest in North America; APAC/EMEA payment networks and tax handling are less mature.',
  ],
};

// Prospects — varied pipeline stages so the dashboard filter has something to do.
// `outputs` lists which pre-written outputs (below) attach to each.
export const PROSPECTS = [
  {
    companyName: 'Pinnacle Engineering Group',
    website: 'pinnacleeng.ca',
    industry: 'Engineering consulting',
    companySize: '200-1000',
    contactName: 'Christine Leblanc',
    contactRole: 'CFO',
    contactFunctionalArea: 'Finance',
    companySizeLabel: '320 employees',
    currentTools: ['QuickBooks Enterprise', 'shared Visa cards', 'Excel expense tracker'],
    painPoints: [
      { description: 'Month-end close takes 12 days — half of it chasing receipts and re-categorising transactions', priority: 'high', source: 'discovery' },
      { description: '3 shared corporate cards with no visibility into who charged what', priority: 'high', source: 'discovery' },
      { description: 'Expense reports are Word docs emailed to the controller', priority: 'medium', source: 'discovery' },
    ],
    triggerEvent: 'Failed an internal audit — board demanded better financial controls and visibility',
    successCriteria: 'Clean audit trail and a close under a week',
    urgency: 'urgent',
    pipelineStage: 'demo',
    competitors: [
      { name: 'SAP Concur', notes: 'Got a quote — sticker shock' },
      { name: 'Ramp', notes: 'US-only banking requirement is a blocker' },
    ],
    stakeholders: [
      { name: 'Christine Leblanc', role: 'CFO', concerns: 'Champion and economic buyer; the audit finding scared the board' },
      { name: 'Maria', role: 'Controller', concerns: 'Day-to-day user; skeptical of "another system" after a failed QuickBooks migration' },
      { name: 'IT Director', role: 'IT', concerns: 'Wants Azure AD / SSO integration' },
    ],
    freeformNotes: 'Christine is both champion and economic buyer — very motivated after the audit. Maria (controller) will live in the platform and is wary after last year’s bad QuickBooks migration; win her with the implementation plan, not features. IT wants SSO.',
    researchAccepted: {
      r1: { id: 'r1', type: 'industry', confidence: 'confirmed', title: 'Engineering firms face tightening client audit requirements', summary: 'Mid-size engineering consultancies bidding on public-sector and infrastructure work increasingly face financial-controls scrutiny as a condition of the contract — audit-readiness is becoming a sales prerequisite, not just a compliance chore.', source: 'industry reporting' },
      r2: { id: 'r2', type: 'painpoints', confidence: 'inferred', title: 'CFOs at this size are consolidating point tools', summary: 'At ~300 employees, finance teams typically outgrow QuickBooks + spreadsheets and start consolidating expense, AP, and card management — the "we have too many disconnected tools" moment.', source: '' },
    },
    outputs: ['prospect-brief', 'talking-points', 'script', 'one-pager', 'discovery-questions'],
  },
  {
    companyName: 'Lakeside Hospitality Corp',
    website: 'lakesidehospitality.com',
    industry: 'Hospitality (hotel chain)',
    companySize: '200-1000',
    contactName: 'Robert Fournier',
    contactRole: 'VP of Finance',
    contactFunctionalArea: 'Finance',
    currentTools: ['Sage 300', 'Amex corporate cards', 'paper-based AP process'],
    painPoints: [
      { description: 'AP team of 3 processes 800+ vendor invoices/month by hand across 8 properties', priority: 'high', source: 'discovery' },
      { description: 'Corporate card reconciliation is a monthly nightmare across 8 hotels', priority: 'high', source: 'discovery' },
    ],
    triggerEvent: 'New CEO from a PE firm — wants financial operations modernised within 12 months',
    urgency: 'deciding',
    pipelineStage: 'proposal',
    competitors: [
      { name: 'Coupa', notes: 'Too enterprise' },
      { name: 'Tipalti', notes: 'AP-only; no card/expense coverage' },
    ],
    stakeholders: [
      { name: 'Robert Fournier', role: 'VP Finance', concerns: 'Operator driving implementation' },
      { name: 'Hotel GMs', role: 'Property managers', concerns: 'Run properties semi-autonomously; resist corporate oversight' },
    ],
    freeformNotes: 'Strong executive sponsorship from the new PE-hired CEO. Robert: "I need visibility without starting a revolt." The 8 GMs each have their own vendors and approval habits.',
    researchAccepted: {},
    outputs: ['prospect-brief'],
  },
  {
    companyName: 'MapleCare Senior Living',
    website: 'maplecareliving.ca',
    industry: 'Senior care (long-term care)',
    companySize: '200-1000',
    contactName: 'Diane Tremblay',
    contactRole: 'VP Finance & Administration',
    contactFunctionalArea: 'Finance',
    currentTools: ['Sage Intacct', 'BMO corporate cards', 'manual AP'],
    painPoints: [
      { description: 'AP team processes 1,200+ invoices/month across 6 care homes — entirely manual', priority: 'high', source: 'discovery' },
      { description: 'Ministry funding requires expense tracking by funding envelope, done in Excel after the fact', priority: 'high', source: 'discovery' },
    ],
    triggerEvent: 'Ministry announced stricter reporting requirements next fiscal year',
    urgency: 'urgent',
    pipelineStage: 'demo',
    competitors: [{ name: 'Bill.com', notes: 'US-focused, weak on Canadian tax' }],
    freeformNotes: 'Strong fit. Diane knows exactly what she needs and has budget authority. Sage Intacct integration confirmed on our side. Hard deadline from the Ministry.',
    researchAccepted: {},
    outputs: [],
  },
  {
    companyName: 'Atlas Legal Partners',
    website: 'atlaslegalpartners.com',
    industry: 'Law firm (mid-size)',
    companySize: '50-200',
    contactName: 'Jonathan Hargreaves',
    contactRole: 'Managing Partner',
    currentTools: ['Clio', 'QuickBooks', 'Amex cards', 'paper expense reports'],
    painPoints: [
      { description: 'Client-billable expenses not tracked separately from firm expenses — revenue leakage', priority: 'high', source: 'discovery' },
      { description: 'Partners resist spending controls; associates submit expenses months late', priority: 'medium', source: 'discovery' },
    ],
    triggerEvent: 'Two partners argued over a $40K conference expense nobody approved',
    urgency: 'deciding',
    pipelineStage: 'negotiation',
    competitors: [{ name: 'Center', notes: 'Liked it but lacked Clio integration' }],
    freeformNotes: 'Political minefield. The revenue-leakage angle on client-billable expenses is the strongest hook (partners care about revenue). Needs Clio integration or it’s dead on arrival.',
    researchAccepted: {},
    outputs: [],
  },
  {
    companyName: 'Bloom & Vine Floral Supply',
    website: 'bloomandvine.com',
    industry: 'Wholesale floral distribution',
    companySize: '10-50',
    contactName: 'Samara Osei',
    contactRole: 'Owner/CEO',
    currentTools: ['Excel', 'personal credit cards', 'cheques'],
    painPoints: [
      { description: "Can't tell which product lines are profitable — expenses not tracked by category", priority: 'medium', source: 'discovery' },
    ],
    triggerEvent: 'Accountant flagged $12K overpaid in HST from bad categorisation',
    urgency: 'evaluating',
    pipelineStage: 'discovery',
    freeformNotes: 'Small (45 people) — borderline too small for ClearSpend. Samara is the whole finance team; main worry is complexity. Be honest about fit.',
    researchAccepted: {},
    outputs: [],
  },
  {
    companyName: 'DataStream Analytics',
    website: 'datastreamanalytics.io',
    industry: 'Data analytics SaaS',
    companySize: '50-200',
    contactName: 'Tyler Brennan',
    contactRole: 'Head of Finance',
    contactFunctionalArea: 'Finance',
    currentTools: ['Brex', 'Slack', 'Google Sheets'],
    painPoints: [],
    triggerEvent: 'An SDR cold-called; Tyler took the meeting to "stay informed"',
    urgency: 'exploring',
    pipelineStage: 'research',
    freeformNotes: 'No active need — happy with Brex. Tyre-kicker. A nurture, not a pursuit. Good honesty test for the outputs.',
    researchAccepted: {},
    outputs: [],
  },
];

// ── Pre-written outputs (Markdown). Keyed by companyName → { type: markdown } ──

const PINNACLE_BRIEF = `## At a glance
**Pinnacle Engineering Group** — Christine Leblanc · **CFO** · **320 employees** · engineering consulting

**WHY NOW:** **Failed an internal audit** — the board is demanding financial controls and visibility.
**STAGE:** Demo · **URGENCY:** Urgent
**EVALUATED:** **SAP Concur** (quoted — sticker shock), **Ramp** (US-only banking is a blocker)

## Their world right now
**Month-end close runs 12 days** — and half of it is chasing paper. The team re-categorises transactions and hunts receipts before the books can shut. It's not analysis; it's cleanup.

**Three shared Visa cards, no visibility.** Nobody can say who charged what until the statement lands. *Reconciliation is likely a monthly scramble rather than a routine.*

**Expense reports are Word docs emailed to the controller.** Maria keys them in by hand. It works — barely — and it doesn't scale.

**The audit is the real driver.** Christine isn't shopping for convenience; the board got spooked and wants clean controls. That makes this urgent in a way a normal efficiency pitch isn't.

## What we don't know yet
**❓ Open questions**
- "What exactly did the audit flag — controls, documentation, or both?"
  → It tells you whether to lead with **approval workflows** or the **audit trail**. Changes the demo emphasis.
- "After the failed QuickBooks migration, what specifically went wrong for Maria?"
  → Her buy-in is the risk. Knowing the scar lets you address it directly instead of pitching past it.

**⚠ Assumptions to verify**
- QuickBooks Enterprise is the ERP — *confirm the version and how AP flows today.*
  → Determines how automated the invoice hand-off can be. Don't promise a depth of integration you haven't checked.

## How it connects
**PAIN:** 12-day close, half spent chasing receipts and re-categorising

CONNECTS TO: AI receipt matching + real-time GL coding

> **PICTURE THIS:** It's the first business day of the month. Instead of Maria chasing three cardholders for receipts, the transactions are already categorised and coded — receipts attached at the point of sale. The close starts from clean data, and the week she used to lose is just... back.

**FIT:** Strong — this is the core use case.
**PROOF:** Meridian Health Partners took close from **9 days to 3.5** and found **$47K/yr** in duplicate subscriptions in month one.

---

**PAIN:** Three shared cards, no idea who charged what

CONNECTS TO: Per-person virtual cards + real-time spend dashboard

> **PICTURE THIS:** Christine opens one dashboard and sees every card charge as it happens — who, what, which project — already coded. The "whose $2,400 is this?" email thread never gets started.

**FIT:** Strong.
**PROOF:** Cascade Marketing eliminated "who charged this?" entirely and cut expense-report time from **22 minutes to under 2**.

## Landmines & dynamics
**Maria is the swing vote, not Christine.** Christine will sign, but Maria lives in the tool and is burned from the last migration. If she's in the room, lead with the **2–4 week implementation and parallel run**, not features.

**Don't out-price yourself into the Concur trap.** They already flinched at Concur's cost. The wedge is "modern, deploys in weeks, people use it" — not "cheaper enterprise."

**IT wants SSO.** Have the Azure AD / SSO answer ready; it's a quiet gate.

## If this works
**The close:** under 5 days, because the data is clean before the books shut. Christine walks into the next board meeting with the audit trail already built.

**Maria's month:** she's reviewing exceptions, not re-keying Word docs. The migration she feared turned out to be a two-week parallel run.

**What doesn't change:** QuickBooks stays the system of record. ClearSpend feeds it cleaner data faster — it doesn't ask the team to relearn their ledger.`;

const PINNACLE_TALKING = `## Opening frame
"Based on the audit finding, I want to show you exactly how the close gets shorter and the card spend gets visible — and be honest about what it takes to get there."

## Pain by pain

### The 12-day close
- **Show:** receipt matching + real-time categorisation
- **Say:** "Watch a card charge land — coded and matched before anyone touches it."
- **Skip:** the analytics deep-dive; that's not their pain today
- **Ask:** "How much of your 12 days is cleanup versus actual reporting?"

### Three shared cards
- **Show:** per-person virtual cards + the live spend dashboard, filtered by cardholder
- **Say:** "Every charge, who made it, what project — as it happens."
- **Ask:** "Who holds those three cards today, and who *should* have their own?"

### Audit trail
- **Show:** the per-transaction history — requester, approver, policy applied, receipt
- **Say:** "This is the trail the board asked for, built automatically."

## If they raise…
- **If** they mention Concur's price → "We deploy in 2–4 weeks and people actually use it — Concur's mobile app is 2.4 stars, ours is 4.7."
- **If** Maria raises the last migration → walk the 2–4 week parallel-run timeline; don't argue features.
- **If** IT asks about SSO → confirm Azure AD support and offer a technical validation call.

## Closing frame
"The picture is a close under a week and an audit trail that builds itself — without asking Maria to relearn her ledger. QuickBooks stays; we just feed it clean data faster."`;

const PINNACLE_SCRIPT = `[Opening — before sharing screen]

"Christine, thanks for the time. Before I show you anything, I want to keep this anchored to what actually matters to you right now — the audit finding, the 12-day close, and getting real visibility into those shared cards. That the right focus?"

[Pause — let her confirm or redirect]

---

[Section 1: the close — share screen, show receipt matching]

"So here's a charge hitting a card. Nobody's opening a PDF or emailing a cardholder — it's already categorised, matched, and coded."

[Check in] "How much of your twelve days is this kind of cleanup versus actual reporting?"

"One honest note — you're on QuickBooks Enterprise. It stays your system of record; we feed it clean data faster. I want to confirm the exact AP hand-off with our team before I promise a specific depth there."

[Pause — candor builds trust]

---

[Section 2: the cards]

"These three shared cards — here's the same spend as per-person cards on one live dashboard. Who, what, which project, the moment it happens."

[If Maria is on the call] "Maria, I know you've been through a rough migration before. Can I walk you through what the first two weeks actually look like? It's a parallel run — nothing gets ripped out."

[Pause]

"That's the core of it. The close gets shorter, the card spend gets visible, and the audit trail builds itself. Want me to set up a technical validation call with your IT lead on SSO?"`;

const PINNACLE_ONEPAGER = `## What we heard
Your internal audit flagged financial controls, and the board wants that fixed. Today month-end close takes about **12 days** — much of it chasing receipts and re-categorising — and three shared corporate cards make it hard to see who spent what.

## What changes
Card charges and vendor invoices arrive already categorised and coded, with receipts attached automatically. Approvals follow a clear policy, and every transaction carries a full history — requester, approver, receipt. The close moves from roughly 12 days toward **under a week**, and the audit trail the board asked for is built as you go.

## What stays the same
QuickBooks stays your system of record. Your team keeps their ledger and their process — ClearSpend feeds cleaner data into it faster, rather than replacing anything.

## Open questions
- Confirming the exact QuickBooks Enterprise integration path for AP.
- SSO via Azure AD for your IT team.

## Next steps
A short technical validation call with IT on SSO and the QuickBooks hand-off, then a scoped 2–4 week implementation plan with a parallel run.`;

const PINNACLE_QUESTIONS = `## What you already have
**Pinnacle Engineering Group**, **320 employees**, engineering consulting. Champion + economic buyer is **Christine (CFO)**; **Maria (Controller)** is the daily user and the adoption risk. Trigger: a **failed internal audit**. Pain is well-mapped (12-day close, shared cards, manual expense reports). Evaluating Concur and Ramp.

## Questions to ask next

### P1 — most important
#### "What specifically did the audit flag — the controls themselves, the documentation, or both?"
- **Why it matters:** MISSING. Decides whether to lead the deal on approval workflows or the audit trail — and it's the board's actual criterion.
- **Listen for:** whether they name a concrete gap (no approval on X) vs a vague "tighten things up."

#### "Who is the economic buyer if this goes past a certain number — you, or does it go to the board?"
- **Why it matters:** ASSUMED. You're treating Christine as the buyer; a board threshold changes the decision process and timeline.
- **Listen for:** a dollar figure or a committee.

### P2
#### "What went wrong with the QuickBooks migration last year?"
- **Why it matters:** Maria's buy-in is the risk; the specific scar tells you how to de-risk the rollout.
- **Listen for:** data loss, downtime, or a training gap — each needs a different reassurance.

### P3
#### "If nothing changes before your next audit, what's the consequence?"
- **Why it matters:** Quantifies the cost of inaction — the Challenger-style stake that makes the timeline real.
- **Listen for:** a deadline, a client requirement, or board pressure with teeth.`;

const LAKESIDE_BRIEF = `## At a glance
**Lakeside Hospitality Corp** — Robert Fournier · **VP of Finance** · **8 hotel properties**

**WHY NOW:** **New CEO from a PE firm** — mandating financial modernisation within 12 months.
**STAGE:** Proposal · **URGENCY:** Deciding
**EVALUATED:** **Coupa** (too enterprise), **Tipalti** (AP-only, no card/expense coverage)

## Their world right now
**Three people process 800+ invoices a month by hand** — opening PDFs, keying into Sage 300, hunting for the matching PO. Every month.

**Card reconciliation across 8 properties is "a monthly nightmare"** (Robert's words) — figuring out which charge belongs to which hotel, department, and GM before the books close.

**Each GM runs their property like their own business.** *They likely see corporate spend oversight as friction, not help.* Robert needs visibility across all eight without starting a fight.

## What we don't know yet
**❓ Open questions**
- "What has the CEO actually asked you to report on?"
  → PE mandates often precede a transaction; if so, timelines and priorities shift.

**⚠ Assumptions to verify**
- Sage 300 is the ERP — *our native connector is Sage **Intacct**, not 300.* Confirm the integration path before committing; it directly affects how automated the AP hand-off is. Don't bluff this.

## How it connects
**PAIN:** Manual AP — 800+ invoices/month, team of 3, into Sage 300

CONNECTS TO: Invoice OCR → PO matching → approval routing

> **PICTURE THIS:** An invoice arrives. Instead of someone reading the PDF and typing it into Sage, the system reads it, matches the PO, and routes it for approval. The team handles the exceptions — not the routine 800.

**FIT:** Strong concept — **⚠ GAP:** Sage 300 (vs Intacct) integration unconfirmed. Verify early.

## Landmines & dynamics
**GM rollout is make-or-break.** Robert asked for "visibility without a revolt." Position it as *routine spend gets faster; only the unusual gets flagged* — not "corporate is watching."

**Sage 300 ≠ Sage Intacct.** If it comes up before it's verified, say exactly that. Honesty here beats a vague "we integrate with Sage."

## If this works
**Month-end** stops being a scramble: each property's spend is categorised and coded in real time, close runs in days not weeks. **GMs** get cards scoped to their operation — routine spend flows, unusual spend gets a quick check. **What doesn't change:** Sage stays the system of record.`;

export const OUTPUTS = {
  'Pinnacle Engineering Group': {
    'prospect-brief': PINNACLE_BRIEF,
    'talking-points': PINNACLE_TALKING,
    script: PINNACLE_SCRIPT,
    'one-pager': PINNACLE_ONEPAGER,
    'discovery-questions': PINNACLE_QUESTIONS,
  },
  'Lakeside Hospitality Corp': {
    'prospect-brief': LAKESIDE_BRIEF,
  },
};
