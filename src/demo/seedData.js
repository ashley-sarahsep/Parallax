/**
 * Demo seed data — a fully populated Tracklight workspace so a shared demo link
 * shows Parallax alive with zero setup and no API key. Outputs are pre-written
 * (not model-generated) so viewers see finished Prospect Briefs, talking points,
 * scripts, one-pagers, and discovery questions without a key — and, in demo
 * mode, watch them "generate" with a simulated reveal the first time each opens.
 *
 * Tracklight = a fictional marketing attribution & campaign-analytics SaaS: it
 * ties ad spend across channels to real pipeline and revenue by joining the ad
 * platforms to the CRM. See src/demo/seed.js for how this is loaded.
 */

export const PRODUCT = {
  name: 'Tracklight',
  tone: 'consultative',
  // Show the framework feature off in the demo.
  frameworks: { qualification: 'meddpicc', discovery: 'spin', messaging: 'challenger' },
  // Show the "How you learn" feature configured — the seller-as-learner side.
  learningStyle: {
    structure: 'mixed',
    density: 'balanced',
    summaryFirst: true,
    useTables: true,
    notes: 'I skim the headers first, then dig into the part that matters. Lead with the one thing I can’t miss.',
  },
  valueProps: [
    { title: 'Attribution marketers actually trust', description: 'Every touch from the first ad click to the closed deal, weighted across the journey — not last-click guesswork that hands all the credit to branded search.' },
    { title: 'One view across every channel', description: 'Paid search, social, email, events, organic — reconciled in a single dashboard, instead of ten platform reports that each claim the same revenue.' },
    { title: 'Revenue, not vanity metrics', description: 'Syncs the CRM so campaigns map to pipeline and closed-won dollars. Spend lines up against revenue, not clicks and impressions nobody can bank.' },
    { title: 'Catch wasted spend in days', description: 'See the campaigns burning budget with no downstream revenue within a week — not at the quarter-end post-mortem when the money is already gone.' },
    { title: 'Board-ready reporting', description: 'The marketing-ROI slide builds itself: what we spent, what it sourced, what it closed — in the CFO’s language, not the ad platform’s.' },
  ],
  features: [
    { name: 'Multi-touch attribution engine', benefit: 'Credits every touch across the journey, with first-touch / last-touch / multi-touch side by side', category: 'Analytics' },
    { name: 'Cross-channel dashboard', benefit: 'Paid, organic, email, and events reconciled in one place', category: 'Marketing ops' },
    { name: 'CRM revenue sync', benefit: 'Salesforce & HubSpot: ties campaigns to pipeline and closed-won', category: 'RevOps' },
    { name: 'Ad-platform connectors', benefit: 'Google, Meta, LinkedIn, TikTok Ads via OAuth — no data-warehouse project', category: 'Integration' },
    { name: 'Spend pacing & budget alerts', benefit: 'Flags a campaign overspending with no pipeline before the month closes', category: 'Spend' },
    { name: 'Report & board-deck builder', benefit: 'The quarterly marketing-ROI deck, generated from live data', category: 'Reporting' },
  ],
  differentiators: [
    { vs: 'Google Analytics 4', advantage: 'Follows the dollar, not just the session', detail: 'GA4 stops at traffic and on-site events; it can’t tie a LinkedIn campaign to a closed deal. Tracklight joins ad data to CRM revenue.' },
    { vs: 'Spreadsheets', advantage: 'Live, not a monthly hand-built pull', detail: 'The real competitor is the analyst who rebuilds the attribution model by hand every month — slow, brittle, and out of date the day it ships.' },
    { vs: 'Enterprise MMM / Adobe (Bizible)', advantage: 'Weeks to value, not a 6-month implementation', detail: 'The big suites need a services engagement and a data team. Tracklight is OAuth connectors and first attributed pipeline in under two weeks.' },
    { vs: 'Northbeam / Triple Whale (DTC-only)', advantage: 'Works for B2B pipeline too, not just DTC checkout', detail: 'The DTC attribution tools stop at the e-commerce purchase. Tracklight also handles B2B’s long, CRM-tracked pipeline.' },
  ],
  objections: [
    { objection: 'We already have GA4.', response: 'GA4 tells you traffic and on-site behaviour; it can’t connect a campaign to a closed deal in your CRM. Tracklight joins the two — that’s the gap GA4 structurally can’t fill.' },
    { objection: 'Attribution is never perfect.', response: 'True, and no model is. Tracklight is transparent about its model and shows first-touch, last-touch, and multi-touch side by side, so you trust the trend and the relative ranking — not a false-precise single number.' },
    { objection: 'Setup sounds like a data-warehouse project.', response: 'The connectors are OAuth, not an ETL build. Most teams see their first attributed pipeline in under two weeks — no data engineer required.' },
    { objection: 'Can’t our data team just build this?', response: 'They can, and some do — then they own and maintain it forever, and it breaks every time an ad platform changes its API. Tracklight is the maintained version.' },
  ],
  caseStudies: [
    { industry: 'E-commerce (DTC)', companySize: '50-200', outcome: 'Cut 22% of paid-social spend that drove no repeat revenue', detail: 'Rivercrest Goods — found a prospecting campaign that looked efficient on last-click but sourced almost no second purchase; reallocated to email and retention.' },
    { industry: 'B2B SaaS', companySize: '200-1000', outcome: 'Tied $3.1M of pipeline to specific campaigns', detail: 'Northwind Systems — killed a trade-show line that looked busy but closed nothing, and defended the webinar program with real sourced pipeline.' },
    { industry: 'Subscription / app', companySize: '50-200', outcome: 'Exposed branded search taking credit for demand it didn’t create', detail: 'Tempo Fitness App — multi-touch showed branded search was harvesting intent other channels generated; shifted budget upstream.' },
  ],
  limitations: [
    'Digital channels only — no offline, TV, OOH, or print attribution today. Spend that happens off the internet stays off the model.',
    'Closed-revenue attribution needs a supported CRM (Salesforce or HubSpot). Without one, you get spend and engagement attribution but not closed-won dollars.',
    'Not an ad buyer — it measures and recommends; it does not place media or auto-optimise bids.',
    'Mobile-app install attribution (iOS SKAdNetwork) is limited — Tracklight is strongest on web and CRM journeys, not deep in-app MMP territory.',
    'Historical backfill is limited to what each ad platform exposes (typically ~13 months).',
  ],
};

// Prospects — varied pipeline stages, urgency, and fit (including honest
// non-fits) so the dashboard and the briefs have real range. `outputs` lists
// which pre-written outputs (below) attach to each.
export const PROSPECTS = [
  {
    companyName: 'Brightwell Home Goods',
    website: 'brightwellhome.com',
    industry: 'E-commerce (DTC home goods)',
    companySize: '50-200',
    contactName: 'Dana Okafor',
    contactRole: 'VP Marketing',
    contactFunctionalArea: 'Marketing',
    companySizeLabel: '140 employees',
    currentTools: ['Google Analytics 4', 'Meta Ads Manager', 'Klaviyo', 'Shopify'],
    painPoints: [
      { description: 'Spending ~$180K/month on paid and can’t say which channels drive repeat buyers vs one-time deal-chasers', priority: 'high' },
      { description: 'Last-click in GA4 hands most credit to branded search, so the real demand drivers look worthless', priority: 'high' },
      { description: 'New CFO is demanding ROI justification on every paid line after a soft quarter', priority: 'high' },
    ],
    triggerEvent: 'New CFO demanding paid-spend justification after a weak Q3',
    successCriteria: 'Prove (or disprove) paid-social ROI and reallocate budget with confidence before Q1 planning',
    urgency: 'urgent',
    pipelineStage: 'demo',
    competitors: [
      { name: 'GA4', notes: 'Already have it — free, but stops at traffic' },
      { name: 'Northbeam', notes: 'Quoted — strong on DTC but pricey, and the CFO balked' },
    ],
    stakeholders: [
      { name: 'Dana Okafor', role: 'VP Marketing', concerns: 'Champion; needs to defend her budget with real numbers' },
      { name: 'New CFO', role: 'CFO', concerns: 'Economic buyer; skeptical of marketing ROI claims, wants revenue not clicks' },
      { name: 'Growth Marketer', role: 'Paid media', concerns: 'Daily user; worried a tool will be used to cut "her" channels' },
    ],
    freeformNotes: 'Dana is the champion but the new CFO is the economic buyer and the skeptic — win the CFO with revenue language, not attribution jargon. The growth marketer is nervous this becomes a hatchet; frame it as "find the winners," not "cut."',
    researchAccepted: {
      r1: { id: 'r1', type: 'industry', confidence: 'confirmed', title: 'DTC acquisition costs still elevated post-iOS privacy changes', summary: 'DTC brands continue to face higher and noisier paid-acquisition costs since Apple’s ATT changes degraded platform-reported conversions — making independent, CRM-joined attribution more valuable, not less.', source: 'industry reporting' },
      r2: { id: 'r2', type: 'painpoints', confidence: 'inferred', title: 'Brands this size are consolidating channel reporting', summary: 'At ~$2M/yr in paid spend, DTC teams typically outgrow native platform dashboards and start looking for one reconciled view before a budget-planning cycle.', source: '' },
      r3: { id: 'r3', type: 'company', confidence: 'unverified', title: 'May be moving paid media in-house from their agency', summary: 'Heard secondhand that Brightwell is bringing paid media in-house this quarter. If true, Dana’s team owns the spend decisions directly — which changes who feels the ROI pressure.', source: '', caveat: 'Secondhand — confirm before citing. Check their careers page / LinkedIn for a recent paid-media hire.' },
    },
    outputs: ['prospect-brief', 'talking-points', 'script', 'one-pager', 'discovery-questions'],
  },
  {
    companyName: 'Vantage Cloud',
    website: 'vantagecloud.io',
    industry: 'B2B SaaS (cloud infrastructure)',
    companySize: '200-1000',
    contactName: 'Marcus Reyes',
    contactRole: 'CMO',
    contactFunctionalArea: 'Marketing',
    companySizeLabel: '450 employees',
    currentTools: ['HubSpot', 'Google Ads', 'LinkedIn Ads', 'GA4', 'a spreadsheet attribution model'],
    painPoints: [
      { description: 'Board cut the marketing budget 15% and wants every remaining line defended with pipeline data', priority: 'high' },
      { description: 'Trade shows and field events look busy but nobody can prove what they actually source', priority: 'high' },
      { description: 'Long B2B sales cycle makes the spreadsheet attribution model stale and arguable', priority: 'medium' },
    ],
    triggerEvent: 'Board cut marketing budget 15% — the CMO has to defend every line with sourced pipeline',
    successCriteria: 'A defensible campaign → pipeline → revenue map to take back to the board next quarter',
    urgency: 'deciding',
    pipelineStage: 'proposal',
    competitors: [
      { name: 'Adobe (Bizible)', notes: 'Enterprise — powerful but slow and heavy to implement' },
      { name: 'In-house data team build', notes: 'RevOps lead thinks they can build it; CMO worried about maintenance' },
    ],
    stakeholders: [
      { name: 'Marcus Reyes', role: 'CMO', concerns: 'Champion and buyer; needs board-ready proof fast' },
      { name: 'RevOps Lead', role: 'RevOps', concerns: 'Owns HubSpot; technical gatekeeper who half-wants to build it himself' },
      { name: 'CFO', role: 'Finance', concerns: 'Holds the budget; speaks pipeline and CAC, not impressions' },
    ],
    freeformNotes: 'Marcus needs a board artifact, fast. The RevOps lead is the gatekeeper and the "we could build this" risk — bring him in as a partner, show the maintenance burden he avoids. The CFO cut the budget; the ROI deck is the real deliverable.',
    researchAccepted: {
      r1: { id: 'r1', type: 'industry', confidence: 'confirmed', title: 'B2B marketing under pressure to prove sourced pipeline', summary: 'With tighter budgets, B2B marketing leaders are increasingly measured on sourced and influenced pipeline rather than MQLs — making CRM-joined, multi-touch attribution a board-level requirement.', source: 'industry reporting' },
      r2: { id: 'r2', type: 'company', confidence: 'unverified', title: 'Possibly raising a Series C', summary: 'There may be a funding round in progress — if so, board scrutiny on efficient growth and CAC is even higher, which sharpens the "defend every line" pressure.', source: '', caveat: 'Unconfirmed — verify on their newsroom / a funding database before referencing it in the room.' },
    },
    outputs: ['prospect-brief', 'talking-points', 'script', 'one-pager', 'discovery-questions'],
  },
  {
    companyName: 'Wander & Co.',
    website: 'wanderco.com',
    industry: 'E-commerce (travel & experiences)',
    companySize: '50-200',
    contactName: 'Priya Nair',
    contactRole: 'Head of Growth',
    contactFunctionalArea: 'Growth',
    currentTools: ['Meta Ads', 'Google Ads', 'TikTok Ads', 'GA4', 'Segment'],
    painPoints: [
      { description: 'Doubling paid budget for peak season but the four channels each claim credit for the same bookings', priority: 'high' },
      { description: 'Heavily seasonal — a wrong attribution call before peak is an expensive mistake', priority: 'medium' },
    ],
    triggerEvent: 'Doubling paid budget for peak season and the channel dashboards disagree on what drives bookings',
    successCriteria: 'Confidence in channel mix before the peak-season spend goes out',
    urgency: 'evaluating',
    pipelineStage: 'discovery',
    competitors: [{ name: 'GA4 + a spreadsheet', notes: 'The status quo' }],
    stakeholders: [
      { name: 'Priya Nair', role: 'Head of Growth', concerns: 'Owns the number; wants to scale without wasting the peak budget' },
    ],
    freeformNotes: 'Early discovery. Priya is sharp and data-literate — she’ll respect honesty about attribution’s limits. The timing hook is peak season; the decision needs to land before the budget commits.',
    researchAccepted: {},
    outputs: ['prospect-brief'],
  },
  {
    companyName: 'Ironclad Fitness',
    website: 'ironcladfitness.com',
    industry: 'Fitness (franchise)',
    companySize: '200-1000',
    contactName: 'Jamal Carter',
    contactRole: 'Director of Marketing',
    contactFunctionalArea: 'Marketing',
    currentTools: ['Meta Ads', 'Google Ads', 'local landing pages', 'a franchise CRM'],
    painPoints: [
      { description: 'Franchisees fund a co-op ad pool and are demanding proof it actually drives memberships', priority: 'high' },
      { description: 'Spend is split across 80+ locations; some of the funnel is in-gym and offline', priority: 'high' },
    ],
    triggerEvent: 'Franchisee council is threatening to pull co-op ad funding without proof it drives new memberships',
    successCriteria: 'Location-level proof that co-op ad dollars convert to memberships',
    urgency: 'urgent',
    pipelineStage: 'demo',
    competitors: [{ name: 'Nothing formal', notes: 'Franchise reporting is a manual monthly deck' }],
    stakeholders: [
      { name: 'Jamal Carter', role: 'Director of Marketing', concerns: 'Needs to keep the franchisees funding the pool' },
      { name: 'Franchise council', role: 'Franchisee reps', concerns: 'Want local, per-location ROI — not corporate averages' },
    ],
    freeformNotes: 'Political, not just technical — Jamal’s real buyer is the franchise council. The win is per-location attribution they can see for their own gym. Watch the offline-funnel gap: some joins happen walk-in or in-gym.',
    researchAccepted: {},
    outputs: ['prospect-brief'],
  },
  {
    companyName: 'Summit Financial Advisors',
    website: 'summitadvisors.com',
    industry: 'Financial services (wealth management)',
    companySize: '50-200',
    contactName: 'Eleanor Voss',
    contactRole: 'Marketing Manager',
    contactFunctionalArea: 'Marketing',
    currentTools: ['Google Ads', 'LinkedIn Ads', 'in-person seminars', 'Redtail CRM'],
    painPoints: [
      { description: 'Sales cycles run 6–18 months, so campaign-to-client attribution is nearly impossible by hand', priority: 'high' },
      { description: 'Half the pipeline comes from offline seminars — hard to tie to the digital spend around them', priority: 'medium' },
      { description: 'Compliance limits what can be tracked and stored', priority: 'medium' },
    ],
    triggerEvent: 'A new CMO wants to know whether the seminar program or digital actually drives AUM',
    successCriteria: 'A credible read on which programs source new assets under management',
    urgency: 'exploring',
    pipelineStage: 'discovery',
    competitors: [{ name: 'Status quo', notes: 'Gut feel and a quarterly spreadsheet' }],
    stakeholders: [
      { name: 'Eleanor Voss', role: 'Marketing Manager', concerns: 'Doing the evaluation; reports to the new CMO' },
      { name: 'New CMO', role: 'Marketing leadership', concerns: 'Wants the seminar-vs-digital answer' },
    ],
    freeformNotes: 'Honest-fit case: the long cycle and the offline seminars are where Tracklight is weakest. Lead with the digital half and be candid about the seminar gap — credibility matters more than a stretch here.',
    researchAccepted: {},
    outputs: ['prospect-brief'],
  },
  {
    companyName: 'Nova Robotics',
    website: 'novarobotics.com',
    industry: 'Industrial robotics (B2B hardware)',
    companySize: '200-1000',
    contactName: 'Sofia Lindqvist',
    contactRole: 'VP Demand Generation',
    contactFunctionalArea: 'Marketing',
    currentTools: ['HubSpot', 'LinkedIn Ads', 'Demandbase (ABM)', 'trade shows'],
    painPoints: [
      { description: 'Running an ABM pilot and needs account-level attribution to justify expanding it', priority: 'high' },
      { description: 'Very long hardware sales cycle with many stakeholders muddies any touch-level model', priority: 'medium' },
    ],
    triggerEvent: 'ABM pilot is up for renewal/expansion and needs account-level proof to get funded',
    successCriteria: 'Account-level attribution that shows the ABM program influences real opportunities',
    urgency: 'deciding',
    pipelineStage: 'negotiation',
    competitors: [
      { name: 'Demandbase native reporting', notes: 'Has some of this but siloed to the ABM tool' },
      { name: 'Adobe (Bizible)', notes: 'Considered; heavy' },
    ],
    stakeholders: [
      { name: 'Sofia Lindqvist', role: 'VP Demand Gen', concerns: 'Needs to defend and expand the ABM budget' },
      { name: 'Sales VP', role: 'Sales', concerns: 'Skeptical marketing can prove account influence' },
    ],
    freeformNotes: 'Late stage. The hook is account-level (not just lead-level) attribution for the ABM program. The long cycle is a real caveat — be honest that influence, not tidy last-touch, is the right frame here.',
    researchAccepted: {
      r1: { id: 'r1', type: 'painpoints', confidence: 'inferred', title: 'ABM programs live or die on attribution', summary: 'ABM pilots at hardware companies are frequently cut not because they fail, but because the team can’t prove account-level influence when budgets tighten — making attribution the renewal lever.', source: '' },
    },
    outputs: ['prospect-brief'],
  },
  {
    companyName: 'Leaf & Loam',
    website: 'leafandloam.com',
    industry: 'E-commerce (DTC houseplants)',
    companySize: '1-50',
    contactName: 'Theo Nguyen',
    contactRole: 'Founder & CMO',
    contactFunctionalArea: 'Founder',
    currentTools: ['Shopify', 'Meta Ads', 'TikTok Ads', 'Klaviyo'],
    painPoints: [
      { description: 'Spending ~$25K/month on Meta + TikTok and flying mostly blind on what works', priority: 'high' },
      { description: 'Tiny team — no analyst, no time to build a model', priority: 'medium' },
    ],
    triggerEvent: 'Founder got burned scaling ad spend and wants to know what works before doubling down',
    successCriteria: 'A simple, trustworthy read on which channels drive profitable orders',
    urgency: 'exploring',
    pipelineStage: 'research',
    competitors: [{ name: 'Triple Whale', notes: 'Popular with DTC at this size' }],
    stakeholders: [
      { name: 'Theo Nguyen', role: 'Founder & CMO', concerns: 'Every dollar counts; wary of tool bloat' },
    ],
    freeformNotes: 'Honest-fit case on size: at $25K/mo and a tiny team, Theo may not need an enterprise attribution platform yet. Be candid — a right-sized recommendation now builds the relationship for when they scale.',
    researchAccepted: {},
    outputs: ['prospect-brief'],
  },
  {
    companyName: 'Civic Health Network',
    website: 'civichealth.org',
    industry: 'Healthcare (clinic network)',
    companySize: '200-1000',
    contactName: 'Renee Castellano',
    contactRole: 'Marketing Director',
    contactFunctionalArea: 'Marketing',
    currentTools: ['Google Ads', 'Meta Ads', 'GA4', 'Epic (EHR)'],
    painPoints: [
      { description: 'Patient acquisition runs on digital ads but HIPAA limits what can be tracked and sent to ad platforms', priority: 'high' },
      { description: 'Expanding to 3 new markets and needs to know which channels fill appointment slots', priority: 'high' },
    ],
    triggerEvent: 'Opening in 3 new markets — needs to know which channels actually book appointments',
    successCriteria: 'Compliant attribution that still shows which channels drive booked appointments',
    urgency: 'evaluating',
    pipelineStage: 'discovery',
    competitors: [{ name: 'GA4', notes: 'In place, but PHI constraints make it thin' }],
    stakeholders: [
      { name: 'Renee Castellano', role: 'Marketing Director', concerns: 'Growth target for the new markets' },
      { name: 'Compliance Officer', role: 'Compliance', concerns: 'Hard gate — no PHI to ad platforms' },
    ],
    freeformNotes: 'Real caveat: healthcare PHI/HIPAA constraints limit tracking, and the appointment booking may live in systems Tracklight doesn’t join cleanly. Be honest about what’s attributable vs not — the compliance officer is a hard gate.',
    researchAccepted: {
      r1: { id: 'r1', type: 'industry', confidence: 'confirmed', title: 'Healthcare marketers constrained by HIPAA on ad tracking', summary: 'Regulatory scrutiny has pushed health systems to remove tracking pixels that could send protected health information to ad platforms — making privacy-safe, aggregate attribution a real need and a real constraint.', source: 'industry reporting' },
    },
    outputs: ['prospect-brief'],
  },
  {
    companyName: 'Pixel Forge Games',
    website: 'pixelforge.gg',
    industry: 'Mobile gaming (studio)',
    companySize: '50-200',
    contactName: 'Kenji Watanabe',
    contactRole: 'User Acquisition Lead',
    contactFunctionalArea: 'Growth',
    currentTools: ['Meta Ads', 'Google UAC', 'TikTok Ads', 'AppsFlyer', 'SKAdNetwork'],
    painPoints: [
      { description: 'iOS privacy (ATT) and SKAN made install → LTV attribution coarse and unreliable', priority: 'high' },
      { description: 'CFO is questioning a large UA budget nobody can cleanly justify', priority: 'high' },
    ],
    triggerEvent: 'iOS privacy changes broke their attribution; the CFO is questioning UA spend',
    successCriteria: 'A clearer link between UA spend and downstream player value',
    urgency: 'urgent',
    pipelineStage: 'proposal',
    competitors: [{ name: 'AppsFlyer', notes: 'Their MMP — strong on mobile install, weaker on blended revenue picture' }],
    stakeholders: [
      { name: 'Kenji Watanabe', role: 'UA Lead', concerns: 'Needs to defend the UA budget with something credible' },
      { name: 'CFO', role: 'Finance', concerns: 'Wants UA spend tied to revenue' },
    ],
    freeformNotes: 'Mixed fit, be honest: deep iOS/SKAN install attribution is MMP territory (AppsFlyer), not Tracklight’s core. Where Tracklight helps is the blended cross-channel + revenue picture. Don’t oversell the in-app install depth — name the boundary.',
    researchAccepted: {
      r1: { id: 'r1', type: 'painpoints', confidence: 'inferred', title: 'Post-ATT, UA teams fight to justify spend', summary: 'Since iOS ATT, mobile UA teams routinely struggle to tie installs to lifetime value, putting large UA budgets under finance scrutiny — the pain is real even where the fix is partial.', source: '' },
    },
    outputs: ['prospect-brief'],
  },
  {
    companyName: 'Harbor Freight Collective',
    website: 'harborfreightco.com',
    industry: 'B2B industrial (marketplace)',
    companySize: '200-1000',
    contactName: 'Walt Brennan',
    contactRole: 'Marketing Operations Lead',
    contactFunctionalArea: 'Marketing',
    currentTools: ['print catalog', 'trade shows', 'some Google Ads', 'a CRM'],
    painPoints: [
      { description: 'Most of the budget is offline — catalog and trade shows — with only light digital spend', priority: 'medium' },
      { description: 'Not sure digital attribution is even worth it at their current mix', priority: 'low' },
    ],
    triggerEvent: 'Exploring whether digital attribution is worth adopting at all given a mostly-offline mix',
    successCriteria: 'An honest read on whether a digital attribution tool fits them yet',
    urgency: 'exploring',
    pipelineStage: 'research',
    competitors: [{ name: 'None', notes: 'Earliest exploration' }],
    stakeholders: [
      { name: 'Walt Brennan', role: 'Marketing Ops Lead', concerns: 'Pragmatic; won’t buy a tool that doesn’t fit the spend mix' },
    ],
    freeformNotes: 'Near non-fit, and the brief should say so. Tracklight is digital-only; Harbor’s spend is mostly offline. The right move is honesty about fit and a "come back when digital grows" posture — the credibility anchor of the demo.',
    researchAccepted: {},
    outputs: ['prospect-brief'],
  },
];

// ── Pre-written outputs (Markdown). Keyed by companyName → { type: markdown } ──
// Conventions the reading view relies on: "## " section headers, "> " for the
// PICTURE THIS blockquotes, "**FIT:**" lines (rendered as a fit meter), *italics*
// for inferred notes, markdown tables where a comparison reads better as a grid.

const BRIGHTWELL_BRIEF = `## At a glance
**Bottom line:** A budget-defense play. The new CFO is the real buyer, and the win is turning "$180K/month of paid" into "here's what each dollar actually sources."

**Brightwell Home Goods** — Dana Okafor · **VP Marketing** · **140 employees** · DTC home goods
**WHY NOW:** **New CFO demanding paid-spend ROI** after a soft Q3.
**STAGE:** Demo · **URGENCY:** Urgent
**EVALUATED:** **GA4** (free, but stops at traffic), **Northbeam** (quoted — CFO balked at price)

## Their world right now
**$180K a month going out, and no trusted answer to "what's working."** The team is scaling paid, but can't separate the channels that build repeat buyers from the ones that just harvest one-time deal-chasers.

**GA4's last-click is actively misleading them.** It hands most of the credit to **branded search**, so the channels creating the demand look worthless. *Teams in this spot often cut the wrong channel first — the one GA4 under-credits.*

**The CFO changed the conversation.** This stopped being a marketing-optimisation project and became a budget-justification one. That reframes who you're really selling to.

## What we don't know yet
**❓ Open questions**
- "When the CFO says 'prove ROI,' do they mean *revenue sourced*, or *contribution margin after COGS*?"
  → It changes whether you demo pipeline/revenue or push toward margin. Don't guess the CFO's definition.
- "Is paid media run in-house or by an agency?"
  → *Possibly moving in-house — flagged as unverified below.* It changes who owns the spend decision and feels the pressure.

**⚠ Assumptions to verify**
- Shopify + Klaviyo are the revenue source of truth — *confirm the order/customer data flows you'd join to.*
  → Tracklight's repeat-buyer view depends on it. Don't promise cohort depth you haven't checked.

## How it connects
**PAIN:** Can't tell which paid channels drive *repeat* buyers vs one-time orders

CONNECTS TO: Multi-touch attribution joined to Shopify order history

> **PICTURE THIS:** Dana pulls up one view two weeks in. The "efficient" prospecting campaign that looked great on last-click? It sourced almost no second purchase. The email-assisted journeys GA4 ignored are where the repeat revenue actually lives. She walks into the CFO meeting with that slide instead of a shrug.

**FIT:** Strong — DTC with heavy paid and a CRM-ish source of truth is the core use case.
**PROOF:** Rivercrest Goods cut **22%** of paid-social spend that drove no repeat revenue and moved it to retention.

---

**PAIN:** Branded search is hoarding the credit

CONNECTS TO: First-touch / last-touch / multi-touch, side by side

> **PICTURE THIS:** The same month, three ways. Last-click says branded search is the hero. Multi-touch shows branded search is *harvesting* intent that paid social and email created upstream. For the first time the demand-generating channels get their due.

**FIT:** Strong.
**⚠ GAP:** Needs the ad-platform + Shopify connectors live to show real numbers — the demo shows the model, not their data yet.

## Landmines & dynamics
**Sell the CFO, not the attribution model.** Dana's already convinced. The CFO speaks revenue and margin — lead there, keep the words "multi-touch" out of the first five minutes.

**Don't let it read as a hatchet.** The growth marketer fears this becomes "cut Dana's channels." Frame it as *find the winners and fund them* — she's an ally if she's not threatened.

**Price ghost of Northbeam.** They already balked at one attribution quote. The wedge is value-to-revenue, not "cheaper Northbeam."

## If this works
**The CFO meeting flips.** Dana stops defending and starts reallocating — with a revenue-sourced number behind each move.

**Q1 planning has a spine.** Budget shifts to the channels that build repeat buyers, away from the ones that looked good only on last-click.

**What doesn't change:** Shopify and Klaviyo stay the source of truth. Tracklight reads from them — it doesn't ask the team to re-platform anything.`;

const BRIGHTWELL_TALKING = `## Opening frame
"You've got a new CFO asking hard questions about $180K a month in paid. I want to show you how that spend maps to actual revenue — and be honest about what we can prove in two weeks versus what takes the full data."

## Pain by pain

### "Which channels drive repeat buyers?"
- **Show:** multi-touch attribution joined to Shopify order history, repeat-purchase cohort
- **Say:** "This is the campaign that looked efficient on last-click and sourced no second purchase."
- **Ask:** "If you knew which channels built repeat buyers, what would you move first?"

### Branded search hoarding credit
- **Show:** first-touch / last-touch / multi-touch side by side
- **Say:** "Last-click calls branded search the hero. Watch what multi-touch says."
- **Ask:** "How much of your budget is allocated on last-click today?"

### The CFO's question
- **Show:** the board-ready ROI view — spend in, revenue sourced out
- **Say:** "This is the slide you take to the CFO. Their language, not the ad platform's."

## If they raise…
- **If** price vs Northbeam → "The question isn't cheaper attribution — it's the reallocation it unlocks. Let's size that."
- **If** the growth marketer tenses up → "This finds winners to fund, not channels to cut."
- **If** CFO wants margin not revenue → "We can layer COGS from Shopify — let's confirm the data."

## Closing frame
"Two weeks from connectors to a revenue-sourced view of that $180K — so the next CFO conversation is a reallocation plan, not a defense."`;

const BRIGHTWELL_SCRIPT = `[Opening — before sharing screen]

"Dana, thanks for the time. Before I show anything, I want to keep this anchored to what's actually on your plate — a new CFO asking what that $180K a month really buys. That the right focus for today?"

[Pause — let her confirm or redirect]

---

[Section 1: repeat buyers — share screen, multi-touch joined to Shopify]

"Here's your paid spend mapped against Shopify orders. This campaign up here looks efficient on last-click. But follow it downstream — almost no second purchase. It's buying one-time deal-chasers."

[Check in] "Does that match your gut, or is that a surprise?"

"One honest note — this view gets real once we connect the ad platforms and Shopify. Today I'm showing you the model on sample data; two weeks in, it's your numbers."

[Pause — candor builds trust]

---

[Section 2: branded search]

"Watch this. Last-click says branded search is your best channel. Now multi-touch — branded search is harvesting intent that social and email created first. Those upstream channels have been doing the work and getting none of the credit."

[If the growth marketer is on the call] "To be clear — this isn't about cutting anyone's channel. It's about finding the ones that actually build repeat buyers and funding them harder."

[Pause]

---

[Section 3: the CFO slide]

"And this is the one that matters for your new CFO — spend in, revenue sourced out, in dollars. Not impressions. Not clicks. The number they actually care about."

[Check in] "When your CFO says 'prove ROI' — do they mean revenue sourced, or margin after COGS? Because we can do either, and it changes what I'd set up."

---

[Close]

"So here's the picture: two weeks from now, instead of defending that $180K, you walk into the CFO meeting with a reallocation plan — each move backed by sourced revenue. What would it take to get the connectors turned on?"`;

const BRIGHTWELL_ONEPAGER = `# Brightwell Home Goods × Tracklight

## What we heard
You're running ~$180K/month in paid, a new CFO is asking what it really drives, and GA4's last-click keeps crediting branded search while the channels creating demand look worthless. You need to separate the paid that builds **repeat buyers** from the paid that just chases one-time orders — before Q1 planning.

## What Tracklight does for you
- **Ties your paid spend to Shopify revenue** — not clicks, not impressions. Which campaigns source repeat buyers, in dollars.
- **Shows the credit three ways** — first-touch, last-touch, and multi-touch side by side, so branded search stops hoarding the credit for demand it only harvested.
- **Builds the CFO's slide for you** — spend in, revenue sourced out, in their language.

## The honest part
- You see the real picture once the ad platforms and Shopify are connected — typically **under two weeks**, OAuth, no data-engineering project.
- Tracklight reads from Shopify and Klaviyo; it **doesn't replace them**. Your source of truth stays put.
- It measures and recommends — it **doesn't buy media** for you.

## Proof
A DTC brand your size (Rivercrest Goods) used this to cut **22%** of paid-social spend that drove no repeat revenue and move it into retention — without lowering total orders.

## What happens next
Connect the ad accounts and Shopify, and in two weeks you'll have a revenue-sourced view of that $180K — so the next CFO conversation is a reallocation plan, not a defense.`;

const BRIGHTWELL_QUESTIONS = `## What you already have
From discovery, you know the spend (~$180K/mo), the stack (GA4, Meta, Klaviyo, Shopify), the trigger (new CFO), and the core pain (repeat-buyer attribution, branded-search over-credit). So skip the basics — these questions go after what changes your approach.

## P1 — ask these first
- **"When your CFO says 'prove ROI,' what's the exact metric — revenue sourced, or margin after COGS?"**
  Why: decides whether you demo pipeline/revenue or push to margin. The whole framing hangs on it.
- **"Is paid media run in-house or through an agency — and is that changing?"**
  Why: decides who owns the spend decision and feels the ROI pressure. (You've heard it may be moving in-house — confirm.)
- **"If you could reallocate budget tomorrow with confidence, which channel would you pressure-test first?"**
  Why: surfaces their prior and gives you the before/after the demo should hit.

## P2 — deepen
- "How are you allocating budget today — last-click, blended ROAS, gut?"
- "Where does repeat-purchase data live, and who can authorise a Shopify connection?"
- "What did the Northbeam evaluation get right and wrong for you?"

## P3 — if there's time
- "Who else needs to believe the numbers before budget moves — just the CFO, or the founder too?"
- "What's the Q1 planning timeline we're working back from?"`;

const VANTAGE_BRIEF = `## At a glance
**Bottom line:** A board-defense play with a build-vs-buy gatekeeper. Give Marcus a board-ready pipeline map, and neutralise the "we'll build it ourselves" risk by selling the RevOps lead on the maintenance he avoids.

**Vantage Cloud** — Marcus Reyes · **CMO** · **450 employees** · B2B SaaS (cloud infra)
**WHY NOW:** **Board cut marketing budget 15%** — every line now needs sourced-pipeline proof.
**STAGE:** Proposal · **URGENCY:** Deciding
**EVALUATED:** **Adobe (Bizible)** (powerful, heavy), **in-house build** (RevOps thinks he can do it)

## Their world right now
**The budget got cut, and the defense is manual.** Marcus is rebuilding a spreadsheet attribution model to argue for every remaining line — slow, brittle, and arguable the moment someone questions a number.

**Events look busy and prove nothing.** Trade shows and field marketing consume budget and generate activity, but nobody can say what they actually source. *That's usually where the first defensible cut gets found.*

**The long cycle makes last-touch a lie.** With a multi-month, multi-stakeholder B2B journey, last-touch attribution flatters whatever happened to close the deal and buries the campaigns that created it.

## What we don't know yet
**❓ Open questions**
- "Is the RevOps lead a blocker, a builder, or a potential champion?"
  → He owns HubSpot and half-wants to build this. How you bring him in decides the deal.
- "What's the exact board artifact Marcus needs, and when?"
  → Anchor the whole pitch to that deliverable and that date.

**⚠ Assumptions to verify**
- HubSpot is the single CRM source of truth — *confirm there isn't a second system or a Salesforce migration underway.*
  → The pipeline join depends on it.
- *Possible Series C in progress (unverified)* — if true, efficiency scrutiny is even higher. Confirm before leaning on it.

## Their attribution problem, in one view
Here's why last-click is costing them — the same quarter, two models:

| Channel | Last-click credit | Multi-touch credit |
|---|---|---|
| Branded search | 41% | 14% |
| Webinars | 6% | 23% |
| LinkedIn Ads | 9% | 21% |
| Trade shows | 19% | 7% |
| Email nurture | 4% | 18% |

*Illustrative, not their data — but it's the shape of the argument: the programs that create pipeline are the ones last-click buries.*

## How it connects
**PAIN:** Can't prove what sources pipeline, so can't defend the budget

CONNECTS TO: Multi-touch attribution joined to HubSpot pipeline + closed-won

> **PICTURE THIS:** Marcus opens the board deck the morning of the meeting. Every program has a number next to it — sourced pipeline, influenced pipeline, closed revenue. The webinar line he almost cut is quietly the second-biggest pipeline source. The trade-show line everyone defends on vibes is near the bottom. He's not defending anymore; he's deciding.

**FIT:** Strong — B2B SaaS with HubSpot and a long pipeline is the core use case.
**PROOF:** Northwind Systems tied **$3.1M** of pipeline to specific campaigns and killed a trade-show line that closed nothing.

## Landmines & dynamics
**The RevOps lead is the whole deal.** If he feels sidelined, he builds it himself and you lose. Bring him in as the technical owner; show him the API-maintenance treadmill he *doesn't* have to run.

**Don't out-enterprise yourself toward Bizible.** They flirted with Adobe and found it heavy. Your wedge is weeks-to-value, not feature parity with a suite.

**It's a board artifact, not a dashboard.** Marcus needs a slide he can defend under questioning, not a tool his team logs into. Sell the deliverable.

## If this works
**The board meeting changes tone.** Marcus presents sourced pipeline per program and proposes reallocation — from a position of data, not apology.

**RevOps gets his weekend back.** The model he'd have maintained forever is maintained by Tracklight instead.

**What doesn't change:** HubSpot stays the system of record. Tracklight reads pipeline from it — nobody re-platforms the CRM.`;

const VANTAGE_TALKING = `## Opening frame
"The board cut 15% and now every line needs to defend itself with pipeline. I want to show you the board slide that builds itself — and be straight about where your RevOps lead fits, because he matters here."

## Pain by pain

### Defending the budget
- **Show:** multi-touch sourced + influenced pipeline by program, joined to HubSpot
- **Say:** "This is the slide, per program, in pipeline dollars."
- **Ask:** "What's the exact artifact the board wants, and when?"

### Events that look busy
- **Show:** trade-show vs webinar sourced pipeline, last-touch vs multi-touch
- **Say:** "Here's the line that looks busy and sources nothing — and the one you almost cut that's your #2."
- **Ask:** "Which programs are you least sure about right now?"

### The build-vs-buy question
- **Show:** the connector + maintenance story — what breaks when an ad API changes
- **Say:** "Your RevOps lead could build this. Then he owns it forever. Here's what he'd be maintaining."
- **Ask (to RevOps):** "How much of your quarter already goes to keeping data plumbing alive?"

## If they raise…
- **If** Bizible comparison → "They're powerful and heavy. You need the board number in weeks, not a services engagement."
- **If** RevOps wants to build → partner, don't argue; quantify the maintenance.
- **If** Series C rumor comes up → don't assume; let them raise it.

## Closing frame
"A board-ready, defensible pipeline map per program — in weeks, maintained for you, built on the HubSpot you already run."`;

const VANTAGE_SCRIPT = `[Opening]

"Marcus, thanks for the time. The board cut 15% and now you're defending every line. I want to show you the slide that defends it for you — and be honest about where your RevOps lead fits, because he's central to whether this works. Sound right?"

[Pause]

---

[Section 1: the board slide — share screen, multi-touch joined to HubSpot]

"Here's every program with sourced and influenced pipeline next to it. This webinar line? Second-biggest pipeline source. This trade-show line everyone defends? Near the bottom on what it actually closes."

[Check in] "What's the exact artifact the board wants to see — and when's the meeting?"

---

[Section 2: the RevOps question — say this plainly]

"I want to be straight about something. Your RevOps lead could build a version of this in HubSpot. Some teams do. Then every time Google or LinkedIn changes an API, it's his problem, forever. What I'm offering is the maintained version — so he spends his quarter on revenue work, not data plumbing."

[If RevOps is on the call] "I'd genuinely rather have you as the owner of this than around it — can I show you what the connector maintenance actually looks like?"

[Pause]

---

[Section 3: honesty on the cycle]

"One honest thing about B2B attribution — with your cycle length, no model gives you a perfect single number. What it gives you is a defensible, consistent ranking you can stand behind under questioning. That's what the board actually needs."

---

[Close]

"So: a board-ready pipeline map per program, in weeks, on the HubSpot you already run, maintained by us. What's the next step to get your RevOps lead in a room with our side?"`;

const VANTAGE_ONEPAGER = `# Vantage Cloud × Tracklight

## What we heard
The board cut marketing 15%, and now every line has to defend itself with real pipeline — not MQLs, not impressions. Your attribution lives in a spreadsheet that's slow to rebuild and easy to argue with, your long sales cycle makes last-touch misleading, and events look busy without proving what they source.

## What Tracklight does for you
- **Ties every program to HubSpot pipeline and closed-won** — sourced and influenced, in dollars.
- **Replaces the spreadsheet model** with a live, multi-touch view that holds up under board questioning.
- **Builds the board deck from live data** — per program, in the language finance uses.

## The honest part
- With a long B2B cycle, no model is perfect. Tracklight gives a **transparent, consistent ranking** you can defend — not false precision.
- It runs on the **HubSpot you already have**; nobody re-platforms the CRM.
- Your RevOps team *could* build this — and then maintain it forever. Tracklight is the maintained version, live in **weeks, not a services engagement**.

## Proof
A B2B SaaS company your size (Northwind Systems) tied **$3.1M** of pipeline to specific campaigns and cut a trade-show line that closed nothing — defending the rest of the budget with data.

## What happens next
Connect HubSpot and the ad platforms, and within weeks you'll have a board-ready, per-program pipeline map — so the next budget conversation starts from data, not apology.`;

const VANTAGE_QUESTIONS = `## What you already have
You know the trigger (15% board cut), the stack (HubSpot, Google/LinkedIn Ads, GA4, a spreadsheet model), the stakeholders (Marcus, RevOps lead, CFO), and the core pain (defensible sourced-pipeline attribution on a long cycle). These questions target what's still uncertain.

## P1 — ask these first
- **"What's the exact board artifact you need, and what's the date?"**
  Why: the whole engagement anchors to that deliverable and deadline.
- **"How does your RevOps lead feel about build-vs-buy here?"**
  Why: he's the gatekeeper and the "we'll build it" risk. His posture decides the motion.
- **"Is HubSpot the single source of truth, or is there a second system / a migration coming?"**
  Why: the pipeline join depends on it; a Salesforce migration would change everything.

## P2 — deepen
- "Which programs are you least confident about defending right now?"
- "What did the Bizible evaluation surface — what made it feel too heavy?"
- "Sourced vs influenced pipeline — which does your board actually weight?"

## P3 — if there's time
- "Who presents to the board, and who questions the numbers hardest?"
- "If a program turned out to source nothing, do you have the mandate to cut it?"`;

const WANDER_BRIEF = `## At a glance
**Bottom line:** Right-timed discovery. Priya is about to double peak-season paid across four channels that disagree on credit — the cost of a wrong call is high, which makes attribution worth getting right *now*.

**Wander & Co.** — Priya Nair · **Head of Growth** · travel & experiences DTC
**WHY NOW:** **Doubling paid for peak season**, and the four channel dashboards disagree.
**STAGE:** Discovery · **URGENCY:** Evaluating

## Their world right now
**Four channels, four stories.** Meta, Google, TikTok, and GA4 each claim credit for the same bookings. Scaling into that without a reconciled view means doubling down on whatever the loudest dashboard says.

**Seasonality raises the stakes.** *A wrong channel call before peak isn't a slow bleed — it's a concentrated, expensive mistake in a short window.*

**Priya is data-literate.** She knows attribution is imperfect and will respect candor over a silver-bullet pitch.

## What we don't know yet
**❓ Open questions**
- "What's your attribution window today, and does each channel use its own?"
  → Overlapping windows are usually why the dashboards disagree. It's a fast credibility win.
- "What does 'a good peak' look like in numbers?"
  → Anchors the value to her actual target, not a generic ROAS story.

**⚠ Assumptions to verify**
- Segment is already capturing clean cross-channel events — *confirm the implementation is solid before promising a tidy join.*

## How it connects
**PAIN:** Four channels double-counting the same bookings

CONNECTS TO: One reconciled multi-touch view across all paid channels

> **PICTURE THIS:** Priya looks at one screen instead of four tabs. The booking that Meta, Google, and TikTok each claimed in full shows its real split across the journey. When she doubles the budget, she's doubling down on what actually drives bookings — not on whichever platform counts most aggressively.

**FIT:** Strong — multi-channel DTC paid with a clean event layer is the sweet spot.
**PROOF:** A subscription app (Tempo Fitness) found branded search was taking credit for demand other channels created, and moved budget upstream.

## Landmines & dynamics
**Don't oversell precision.** Priya will test you on attribution's limits. Win by being the honest one: "consistent, reconciled ranking," not "the true number."

**Timing is the lever.** The decision needs to land *before* peak budget commits — tie every next step to that clock.

## If this works
**Peak budget goes out with conviction** — into the channels that actually drive bookings, in the right mix.

**One view replaces four arguments** — the channel-credit debate ends because everyone's looking at the same reconciled picture.

**What doesn't change:** her channel mix and tools stay; Tracklight just reconciles what they're each claiming.`;

const IRONCLAD_BRIEF = `## At a glance
**Bottom line:** The real buyer is the franchise council, not Jamal. The win is **per-location** proof that co-op ad dollars convert to memberships — corporate averages won't save the funding.

**Ironclad Fitness** — Jamal Carter · **Director of Marketing** · fitness franchise (80+ locations)
**WHY NOW:** **Franchise council threatening to pull co-op ad funding** without proof it works.
**STAGE:** Demo · **URGENCY:** Urgent

## Their world right now
**It's political before it's technical.** Jamal's job is keeping franchisees funding the shared ad pool. They don't want a corporate average — they want to see *their* gym's return.

**The funnel leaks offline.** *A meaningful share of joins happen walk-in or in-gym, which no digital tool sees — naming that gap builds trust; hiding it loses the room.*

**Reporting today is a manual monthly deck.** Nobody can answer a franchisee's "did my money work?" in real time.

## What we don't know yet
**❓ Open questions**
- "When a membership is sold, is it captured in the CRM with the location and the lead source?"
  → Per-location attribution lives or dies on that. If it's not captured, that's step one.
- "What share of joins are walk-in vs lead-driven?"
  → Sets honest expectations on how much of the funnel is attributable at all.

**⚠ Assumptions to verify**
- The franchise CRM can join to ad data per location — *confirm location tagging exists and is clean.*

## How it connects
**PAIN:** Franchisees demand proof the co-op pool drives memberships *at their location*

CONNECTS TO: Location-level attribution joining local ad spend to CRM memberships

> **PICTURE THIS:** A franchisee opens a view for *their* gym: the local campaign spent $1,200 last month and is tied to 14 memberships. The council meeting stops being a fight about faith in corporate and becomes a conversation about which local creative worked.

**FIT:** Partial — strong on the digital-lead path, but multi-location and an offline walk-in funnel are real caveats. Set expectations honestly.
**PROOF:** (No exact franchise match in the library — don't fake one. Lean on the method, not a lookalike logo.)

## Landmines & dynamics
**Sell the council, through Jamal.** The decision isn't really his. Give him per-location proof he can show franchisees for *their* gym.

**Name the offline gap first.** If you pretend to attribute walk-ins, a skeptical franchisee torpedoes you. Own it: "here's what we can prove, here's what we can't."

## If this works
**The co-op pool survives** — franchisees see their own location's return and keep funding.

**Jamal gets a weekly answer** instead of a manual monthly deck.

**What doesn't change:** the franchise CRM and local ad accounts stay; Tracklight joins them per location.`;

const SUMMIT_BRIEF = `## At a glance
**Bottom line:** An honest-fit case. The long cycle and offline seminars are where Tracklight is *weakest* — lead with the digital half and be candid, because credibility wins this more than a stretch.

**Summit Financial Advisors** — Eleanor Voss · **Marketing Manager** · wealth management
**WHY NOW:** **New CMO wants the seminar-vs-digital answer** — which actually drives AUM.
**STAGE:** Discovery · **URGENCY:** Exploring

## Their world right now
**Attribution is nearly impossible by hand here.** With a **6–18 month** cycle, the campaign that started a relationship is long forgotten by the time assets move.

**Half the pipeline is offline.** *Seminars likely drive a large share — and they're exactly the channel a digital attribution tool can't see directly.*

**Compliance limits tracking.** What can be captured and stored is constrained, which caps how complete any model can be.

## What we don't know yet
**❓ Open questions**
- "Is seminar attendance captured in the CRM and tied back to the digital invite that drove it?"
  → That's the one bridge between the offline program and a digital model. If it exists, there's a real play.
- "What does the new CMO consider proof — sourced AUM, or meetings booked?"
  → Sets whether this is even a fit worth pursuing now.

**⚠ Assumptions to verify**
- Redtail CRM holds the source and the outcome — *confirm the lead-source hygiene before promising attribution.*

## How it connects
**PAIN:** Can't tell if seminars or digital drive new assets

CONNECTS TO: Attribution across the *digital* touches, joined to CRM outcomes

> **PICTURE THIS:** Eleanor sees that the paid-search and LinkedIn touches *around* a seminar invite are what fill the room — and that the digital half of the program is measurable even when the seminar itself isn't. She brings the CMO a real read on the part that's attributable, and an honest boundary around the part that isn't.

**FIT:** Partial — long cycle and offline seminars are genuine limits. Be the one who says so.
**⚠ GAP:** The in-room seminar conversion itself isn't digitally attributable; only the digital touches around it are.

## Landmines & dynamics
**Don't overpromise the seminar attribution.** The fastest way to lose a careful wealth-management buyer is to claim you can measure something you can't.

**Compliance is a quiet gate.** Have a privacy-and-data answer ready before it's asked.

## If this works
**The CMO gets a straight answer on the digital half** — and a clear, honest line around the seminar half.

**Eleanor looks credible** for naming the limits instead of overselling.

**What doesn't change:** the seminar program and Redtail stay; Tracklight measures the digital touches around them.`;

const NOVA_BRIEF = `## At a glance
**Bottom line:** Late-stage, account-level play. The hook is proving the **ABM program influences real opportunities** — frame it as influence on a long cycle, not tidy last-touch.

**Nova Robotics** — Sofia Lindqvist · **VP Demand Generation** · industrial robotics (B2B hardware)
**WHY NOW:** **ABM pilot up for expansion** — needs account-level proof to get funded.
**STAGE:** Negotiation · **URGENCY:** Deciding

## Their world right now
**The ABM pilot needs a verdict.** It's renewal/expansion time, and "it feels like it's working" won't get the budget. Sofia needs account-level influence she can defend.

**The cycle is long and crowded.** *Hardware deals pull in many stakeholders over many months — any touch-level model has to speak in influence, not single-touch credit.*

**Sales is skeptical.** The Sales VP doubts marketing can prove account influence at all — that doubt is part of the deal.

## What we don't know yet
**❓ Open questions**
- "Is Demandbase's own reporting the incumbent — and what does it fail to show?"
  → You're likely displacing or augmenting siloed ABM reporting. Know the gap you fill.
- "What's the specific number that gets the pilot expanded?"
  → Anchor to the exact threshold Sofia has to clear.

**⚠ Assumptions to verify**
- HubSpot holds account/opportunity data that can join to the ABM touches — *confirm the account mapping is clean.*

## How it connects
**PAIN:** Can't prove the ABM program influences real opportunities

CONNECTS TO: Account-level, multi-touch influence joined to HubSpot opportunities

> **PICTURE THIS:** Sofia shows the Sales VP the target-account list with influence next to each name — these 12 accounts, touched by the ABM program, are now in pipeline worth real money. The "does marketing even do anything" argument loses its footing in front of the account names themselves.

**FIT:** Strong on the account-influence need; the long hardware cycle is a real caveat — sell influence, not last-touch.
**PROOF:** Northwind Systems tied **$3.1M** of pipeline to specific programs — the same account-to-pipeline join applies here.

## Landmines & dynamics
**Win the Sales VP, not just Sofia.** His skepticism is the renewal risk. Bring him account-level evidence, in his language (opportunities, not touches).

**Don't claim precision the cycle can't support.** Influence and consistent ranking is the honest, winning frame.

## If this works
**The ABM pilot gets expanded** — funded on account-level influence, not vibes.

**Marketing and sales stop arguing** over whether the program matters; the account list settles it.

**What doesn't change:** Demandbase and HubSpot stay; Tracklight joins the ABM touches to real opportunities.`;

const LEAF_BRIEF = `## At a glance
**Bottom line:** Honest-fit on size. At **~$25K/month** and a tiny team, Theo may not need an enterprise attribution platform *yet* — a right-sized answer now earns the relationship for when they scale.

**Leaf & Loam** — Theo Nguyen · **Founder & CMO** · DTC houseplants (small team)
**WHY NOW:** **Burned scaling ad spend**, wants to know what works before doubling down.
**STAGE:** Research · **URGENCY:** Exploring

## Their world right now
**Every dollar is personal.** Theo is the founder and the marketer; $25K/month is real money and a wrong call stings immediately.

**No analyst, no time.** *A tool that needs a data person to run it is a non-starter here — simplicity isn't a nice-to-have, it's the requirement.*

**Flying mostly blind.** Meta and TikTok each claim the orders; Theo can't see the real split.

## What we don't know yet
**❓ Open questions**
- "At $25K/month, is a dedicated attribution platform worth the cost and setup for you right now?"
  → The honest question. If the answer's "not yet," say so — and stay in touch for when it is.
- "What's the specific decision you're trying to make — which channel to cut, or whether to scale at all?"
  → Decides whether even a light touch helps today.

## How it connects
**PAIN:** Can't see which of Meta / TikTok drives profitable orders

CONNECTS TO: A simple multi-touch view joined to Shopify

> **PICTURE THIS:** Theo opens one view and finally sees that TikTok is filling the top of the funnel and Meta is closing it — so cutting TikTok (the "worse ROAS" channel on last-click) would have quietly starved the whole thing. The near-mistake becomes an obvious yes.

**FIT:** Borderline — the need is real, but the size may not justify the platform yet. Recommend honestly, even if that means "not now."
**PROOF:** Tempo Fitness (subscription app) found branded/last-click was hiding the real demand drivers — same pattern, bigger company.

## Landmines & dynamics
**Don't oversell a small account.** Theo will remember whether you sold him what he needed or what you wanted to sell. A right-sized recommendation is the long game.

**Simplicity is the deal.** If it looks like it needs an analyst, it's dead on arrival.

## If this works
**Theo scales with eyes open** — or confidently holds, knowing which channel does what.

**You've earned the Series-A conversation** — when Leaf & Loam grows into the platform, you're the trusted call.

**What doesn't change:** Shopify and his ad accounts stay; Tracklight just makes the split visible.`;

const CIVIC_BRIEF = `## At a glance
**Bottom line:** Real-fit with a hard compliance gate. The HIPAA/PHI constraint is central — lead with privacy-safe, aggregate attribution, and let the compliance officer set the boundary with you, not against you.

**Civic Health Network** — Renee Castellano · **Marketing Director** · healthcare clinic network
**WHY NOW:** **Opening 3 new markets** — needs to know which channels fill appointment slots.
**STAGE:** Discovery · **URGENCY:** Evaluating

## Their world right now
**Digital drives patient acquisition, but tracking is constrained.** *HIPAA limits what can be sent to ad platforms — many health systems have pulled pixels entirely, leaving attribution thin.*

**Three new markets raise the stakes.** Renee has a growth target and needs to know which channels actually book appointments, not just generate clicks.

**Compliance is a hard gate, not a checkbox.** The compliance officer can veto anything that touches PHI.

## What we don't know yet
**❓ Open questions**
- "Where does an appointment booking get recorded, and can it be joined to a channel *without* PHI?"
  → The whole play depends on an aggregate, privacy-safe join. If it's impossible here, be honest.
- "What has compliance already ruled out?"
  → Saves you from pitching something that's already vetoed.

**⚠ Assumptions to verify**
- Appointment outcomes can be attributed at an aggregate level that satisfies compliance — *confirm with the compliance officer early, not late.*

## How it connects
**PAIN:** Can't tell which channels fill appointment slots under HIPAA constraints

CONNECTS TO: Privacy-safe, aggregate channel attribution

> **PICTURE THIS:** Renee opens a market-by-market view: in the new region, paid search is filling the morning appointment slots and social is driving awareness that converts later. No patient-level data leaves the building — the picture is aggregate, and compliance signed off on it.

**FIT:** Partial — the need is real, but PHI/HIPAA limits and where booking data lives are genuine constraints. Bring compliance in as a partner.
**⚠ GAP:** Patient-level attribution is off the table; this works only at an aggregate, privacy-safe level — say so plainly.

## Landmines & dynamics
**Compliance is the real buyer's veto.** Get them in early. A tool that *reduces* PHI exposure is a feature, not a risk — frame it that way.

**Don't promise patient-level precision.** In healthcare that's both impossible and a red flag.

## If this works
**Renee allocates the new-market budget with evidence** — and a compliance-approved method.

**Compliance becomes an ally** because the approach shrinks data exposure instead of growing it.

**What doesn't change:** the EHR and clinical systems stay untouched; attribution lives at the aggregate channel level.`;

const PIXEL_BRIEF = `## At a glance
**Bottom line:** Mixed fit, be honest. Deep iOS/SKAN install attribution is MMP territory (AppsFlyer), *not* Tracklight's core — where Tracklight helps is the blended cross-channel + revenue picture. Name the boundary and you're credible.

**Pixel Forge Games** — Kenji Watanabe · **User Acquisition Lead** · mobile gaming studio
**WHY NOW:** **iOS privacy broke their attribution** and the CFO is questioning UA spend.
**STAGE:** Proposal · **URGENCY:** Urgent

## Their world right now
**ATT and SKAN made install→LTV coarse.** *Post-iOS-privacy, tying a specific install to downstream player value is genuinely hard — the pain is real even where the fix is only partial.*

**The CFO is circling the UA budget.** A large spend nobody can cleanly justify is an easy target when finance gets nervous.

**AppsFlyer covers installs, not the blended picture.** Their MMP is strong on mobile install attribution but weaker on the cross-channel + revenue view the CFO actually wants.

## What we don't know yet
**❓ Open questions**
- "Is the real need deep in-app install attribution, or a defensible blended spend→revenue story for the CFO?"
  → Decides whether Tracklight is the right tool or the wrong one. Be honest about which.
- "What player-value data lives outside the MMP — in a CRM, a billing system, a warehouse?"
  → That's where Tracklight can add the revenue layer AppsFlyer doesn't.

**⚠ Assumptions to verify**
- Revenue/LTV data exists somewhere joinable — *confirm it's not locked inside the MMP alone.*

## How it connects
**PAIN:** Can't give the CFO a defensible UA spend→revenue story

CONNECTS TO: Blended cross-channel spend joined to revenue data (where it lives outside the MMP)

> **PICTURE THIS:** Kenji brings the CFO one view: UA spend across Meta, Google, and TikTok against actual revenue cohorts — not SKAN's fuzzy install counts, but dollars. The conversation shifts from "defend the black box" to "here's what each channel returns."

**FIT:** Partial — strong on blended spend→revenue, weak on deep SKAN/in-app install attribution (that stays AppsFlyer's job). Say exactly that.
**⚠ GAP:** Tracklight won't replace the MMP for install-level iOS attribution — position it as the revenue layer on top, not a swap.

## Landmines & dynamics
**Name the boundary first.** If you imply you'll fix SKAN, a sharp UA lead catches it and you lose all credibility. "We're the revenue layer, not your MMP" wins trust.

**The CFO is the audience.** Kenji needs a defensible number for finance — build toward that, not toward UA-team dashboards.

## If this works
**Kenji defends the UA budget** with a blended spend→revenue story the CFO accepts.

**AppsFlyer and Tracklight coexist** — install attribution below, revenue picture on top.

**What doesn't change:** AppsFlyer stays for mobile installs; Tracklight adds the cross-channel revenue view.`;

const HARBOR_BRIEF = `## At a glance
**Bottom line:** Near non-fit — and the brief should say so. Harbor's spend is mostly **offline** (catalog, trade shows); Tracklight is **digital-only**. The credible move is honesty and a "come back when digital grows" posture.

**Harbor Freight Collective** — Walt Brennan · **Marketing Operations Lead** · B2B industrial marketplace
**WHY NOW:** **Exploring** whether digital attribution is even worth adopting at their mix.
**STAGE:** Research · **URGENCY:** Exploring

## Their world right now
**The money is offline.** Catalog and trade shows carry the budget; digital is a thin slice. *An attribution tool that only sees digital would measure the small corner, not the spend that matters.*

**Walt is pragmatic.** He won't buy a tool that doesn't fit the mix — and he'll respect being told it doesn't, yet.

**No urgency, no incumbent.** This is genuine early exploration, not an active project.

## What we don't know yet
**❓ Open questions**
- "What share of the budget is digital today, and is that share growing?"
  → The one number that decides whether Tracklight is worth it now or later.
- "Is there a plan to shift spend toward digital?"
  → If yes, this is a "stay in touch" relationship; if no, it's an honest pass.

## How it connects
**PAIN:** Unsure digital attribution is worth it at a mostly-offline mix

CONNECTS TO: Digital-channel attribution — valuable only once digital is a meaningful share

> **PICTURE THIS:** A year from now, Harbor has shifted a third of its budget to paid search and LinkedIn. *Then* Tracklight lights up the part of the spend that's finally big enough to optimise — and Walt remembers you were the one who told him to wait until it was.

**FIT:** Weak today — digital-only tool, mostly-offline spend. The honest answer may be "not yet."
**⚠ GAP:** Offline (catalog, trade show) spend is unattributable here; that's most of their budget.

## Landmines & dynamics
**Don't force the fit.** Selling Harbor now burns the relationship when it underdelivers. The win is being the honest advisor who said "wait."

**Leave the door open.** Offer to check back when the digital share grows — that's the real opportunity.

## If this works
**Walt trusts you** because you told him the truth about fit.

**You're first in line** when Harbor's digital spend grows into the tool.

**What doesn't change:** nothing today — and that's the honest call. Tracklight fits when the digital budget does.`;

export const OUTPUTS = {
  'Brightwell Home Goods': {
    'prospect-brief': BRIGHTWELL_BRIEF,
    'talking-points': BRIGHTWELL_TALKING,
    script: BRIGHTWELL_SCRIPT,
    'one-pager': BRIGHTWELL_ONEPAGER,
    'discovery-questions': BRIGHTWELL_QUESTIONS,
  },
  'Vantage Cloud': {
    'prospect-brief': VANTAGE_BRIEF,
    'talking-points': VANTAGE_TALKING,
    script: VANTAGE_SCRIPT,
    'one-pager': VANTAGE_ONEPAGER,
    'discovery-questions': VANTAGE_QUESTIONS,
  },
  'Wander & Co.': { 'prospect-brief': WANDER_BRIEF },
  'Ironclad Fitness': { 'prospect-brief': IRONCLAD_BRIEF },
  'Summit Financial Advisors': { 'prospect-brief': SUMMIT_BRIEF },
  'Nova Robotics': { 'prospect-brief': NOVA_BRIEF },
  'Leaf & Loam': { 'prospect-brief': LEAF_BRIEF },
  'Civic Health Network': { 'prospect-brief': CIVIC_BRIEF },
  'Pixel Forge Games': { 'prospect-brief': PIXEL_BRIEF },
  'Harbor Freight Collective': { 'prospect-brief': HARBOR_BRIEF },
};
