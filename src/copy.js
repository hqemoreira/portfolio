/** Locked hiring copy — keep Story / About / Contact in sync. Non-commercial only. */

export const HIRING_ONE_LINER =
  'Built GRYPS: open the Advisor, enter a remote site, get a Resilience Signature — live skill demo for Nordic / Arctic connectivity resilience (non-commercial research prototype).'

export const ROLE_FOCUS =
  'Open to roles in Finland and the EU where an established international commercial career is extended with applied AI and digital capabilities.'

export const HERO_IDENTITY_PRIMARY = 'International B2B Sales & Commercial Management'

export const HERO_IDENTITY_SECONDARY = 'Applied AI for commercial decisions'

export const HERO_SUBLINE =
  'International B2B sales and commercial management, extended through applied AI.'

export const HERO_SUPPORT =
  'Pricing, contracts, key accounts and international markets — now extended with applied AI prototypes for commercial decisions.'

export const HERO_FOCUS = 'International B2B · Pricing & Contracts · Applied AI'

export const HERO_ASK = ROLE_FOCUS

export const HERO_LOCATION = 'Espoo, Finland · International perspective'

export const SITE_TITLE =
  'Henrique Moreira | International B2B Sales & Commercial Management | Applied AI for Commercial Decisions'

export const SITE_DESCRIPTION =
  '18 years leading international industrial B2B sales across 17 markets. Now building AI for commercial decisions.'

export const HOME_PROTOTYPE_STATUS = 'Personal reskilling · Non-commercial'

export const GRYPS_PRIMARY_CTA = 'Explore the GRYPS prototype'

/** Capabilities — seven transferable ways of working. */
export const CAPABILITIES_HEADLINE = 'What I bring'

export const CAPABILITIES_GROUPS = [
  {
    title: 'Multi-market thinking',
    items: 'Connecting markets, customers and competing priorities.',
  },
  {
    title: 'End-to-end process thinking',
    items: 'Understanding how decisions, handovers and dependencies affect the whole journey.',
  },
  {
    title: 'Cross-functional alignment',
    items: 'Bringing different teams and stakeholders together around shared outcomes.',
  },
  {
    title: 'Customer and account perspective',
    items: 'Understanding customer needs, relationships and the commercial context behind decisions.',
  },
  {
    title: 'International & Cross-Cultural Commercial Engagement',
    items: 'Multilingual communication, international customer relationships, cross-cultural collaboration and stakeholder coordination across diverse business environments.',
  },
  {
    title: 'Turning complexity into action',
    items: 'Breaking down complicated situations and translating insight into practical improvements.',
  },
  {
    title: 'Applied AI thinking',
    items: 'Identifying where AI can improve business processes, support decisions and turn opportunities into practical solutions.',
  },
]

export const EXPERIENCE_PARAS = [
  'Nearly two decades in international B2B commercial work have shaped how I understand customers, markets and the operational realities behind commercial decisions. My experience spans international customer and agent-market management, pricing, contracts, demand alignment and portfolio performance, working across different functions and business environments.',
  'I look for the gaps: missing information, a handover that arrives late, or a decision being prepared without the context it needs.',
  'Today, I bring that experience into new challenges, exploring how digital solutions and applied AI can help businesses work better, make informed decisions and turn complexity into practical improvements.',
]

/** Featured projects — homepage skim. Depth on case pages / Triangora details. */
export const FEATURED_PROJECTS = {
  gryps: {
    blurb:
      'Assess → score → rank → document a Resilience Signature for Nordic / Arctic remote connectivity (Model v0.4). Reference scenario: mining 83 · B · OneWeb · 85.',
    themes: ['Problem framing', 'Research & data evaluation', 'Decision-support design', 'Prototype development'],
    status: 'Personal reskilling · Non-commercial',
  },
  triangora: {
    blurb: 'Multi-agent verification of existing claims through independent evidence.',
    themes: ['Claim verification', 'Evidence triangulation', 'Multi-agent workflows', 'Prototype development'],
    status: 'Personal reskilling · Non-commercial',
  },
  morea: {
    blurb: 'An educational EU AI Act Article 4 literacy walkthrough.',
    themes: ['AI literacy research', 'Educational UX', 'Local-first design', 'Prototype development'],
    status: 'Personal reskilling · Non-commercial · Not a compliance service',
  },
}

/**
 * Depth payloads — homepage disclosure + case pages.
 * Framed so employers can distinguish human problem framing, design choices, and limits from tool-assisted build.
 */
export const PROJECT_CONTRIBUTIONS = {
  gryps: {
    problem: 'Remote industrial sites often depend on a single connectivity path and need a fast, auditable resilience read — without a consultancy deck or false precision.',
    approach: 'I framed a closed business loop (assess → score → rank → document) before choosing stack, so the Signature stays a decision-support object rather than a chat demo.',
    designed: 'Methodology, Model v0.4 framing, Advisor UX, and documentation of assumptions and limitations.',
    implemented: 'End-to-end research prototype: deterministic scoring path; optional AI prose that never changes the grade.',
    decisions: 'Kept the score deterministic and gated email behind the longer report only. Mission priorities re-rank options; they never rewrite the Signature number.',
    learned: 'Would next tighten seed-data labelling in the UI and expand scenario coverage while keeping the score non-negotiable.',
    conceptualised: 'Decision-support for remote connectivity resilience — a Resilience Signature as a closed assess → score → rank → document loop.',
    researched: 'Domain constraints for Nordic / Arctic remote operations, data-source honesty, and what a score is allowed to weigh.',
    experimental: 'Non-commercial research prototype — not live RF monitoring, not procurement advice; seed / illustrative data where noted.',
    keyDecision: 'Kept the score deterministic and gated email behind the longer report only. Trust over theater — hiring managers skim one object, not a chat transcript.',
  },
  triangora: {
    problem: 'An informed-looking report can still rest on repetition, omission or contradiction — URL count is not evidence count.',
    approach: 'I designed verification around independent source families and honest abstention, not agent agreement or claim generation.',
    designed: 'Claim submission flow, source-family checking, adversarial review, and evidence-based verdict UX.',
    implemented: 'Working prototype: submit → extract → check → adversarial review → verdict or honest abstention.',
    decisions: 'Agent agreement is never treated as proof; abstention is a correct outcome when evidence is thin. The system never generates intelligence.',
    learned: 'Would next harden source-family classification and evaluation harnesses while keeping the “verify, don’t invent” boundary absolute.',
    conceptualised: 'Multi-agent verification of existing claims — triangulates evidence; never generates intelligence.',
    researched: 'Verification methodology grounded in independent source families rather than agent agreement.',
    experimental: 'Non-commercial research / skill demo; GitHub remains private while under development.',
    keyDecision: 'Agent agreement is never treated as proof — only independent source families count; abstention is a correct outcome when evidence is thin.',
  },
  morea: {
    problem: 'Article 4 literacy is dense. Teams need a calm walkthrough that produces an illustrative pack without pretending to certify.',
    approach: 'I kept the product educational and local-first so practice stays private and never reads as auditor attestation.',
    designed: 'Browser-local inventory → exposure → literacy → quiz → optional policy → export flow and UX.',
    implemented: 'Illustrative walkthrough prototype with local-first privacy until export.',
    decisions: 'Browser-local until export; every surface framed as educational / illustrative — not a compliance service.',
    learned: 'Would next improve pack export clarity and quiz feedback without adding accounts or “get compliant” language.',
    conceptualised: 'Educational EU AI Act Article 4 literacy walkthrough that produces an illustrative evidence pack.',
    researched: 'Article 4 literacy framing for teams — educational, not certification.',
    experimental: 'Educational non-commercial prototype — not a compliance service.',
    keyDecision: 'Kept everything browser-local until export — privacy by default over accounts and cloud sync.',
  },
}

/** Homepage project briefs — only claims already documented on the case material. */
export const PROJECT_BRIEFS = {
  gryps: [
    {
      label: 'Business or research problem',
      text: 'Remote industrial sites often depend on a single connectivity path and need a fast, auditable resilience read, without a consultancy deck or false precision.',
    },
    {
      label: 'Approach',
      text: 'The loop was framed before the stack: assess a site profile, score it with a deterministic Model v0.4, rank connectivity options, and document a Resilience Signature. Optional AI prose may explain. It cannot move the grade. There are no live RF feeds. Seed data is labelled as illustrative.',
    },
    {
      label: 'Solution',
      text: 'An Advisor and a research prototype that return a Resilience Signature: score, grade, risks and ranked options. The reference scenario on this site is illustrative: mining 83 · B · OneWeb · 85.',
    },
    {
      label: 'What it demonstrates',
      text: 'Industrial problem investigation, structured research and methodology, decision-support product thinking, applied AI under a hard constraint, and attention to operational requirements. It is not evidence of commercial sales results.',
    },
    {
      label: 'Status and limitations',
      text: 'Research prototype. Not live RF monitoring, not procurement advice, not commercially deployed, and not generating revenue. Seed or illustrative data where noted.',
    },
  ],
  triangora: [
    {
      label: 'Business or research problem',
      text: 'An informed-looking report can still rest on repetition, omission or contradiction. A count of URLs is not a count of evidence.',
    },
    {
      label: 'Approach',
      text: 'Verification is organised around independent source families and honest abstention. Agent agreement is not treated as proof, and the system does not generate claims.',
    },
    {
      label: 'Solution',
      text: 'A working prototype: submit a claim, extract it, check source families, run an adversarial review, then return a verdict or abstain.',
    },
    {
      label: 'What it demonstrates',
      text: 'AI quality and evidence, fact-checking and source triangulation, AI product design, and responsible AI application. Abstention is a valid outcome when evidence is thin.',
    },
    {
      label: 'Status and limitations',
      text: 'Research prototype, still in development. The repository remains private. This page does not claim a published accuracy score or commercial adoption.',
    },
  ],
  morea: [
    {
      label: 'Business or research problem',
      text: 'EU AI Act Article 4 literacy is dense. A team needs a calm walkthrough that can produce an illustrative pack without pretending to certify anyone.',
    },
    {
      label: 'Approach',
      text: 'The walkthrough stays educational and in the browser until export, so practice does not read as auditor attestation.',
    },
    {
      label: 'Solution',
      text: 'The implemented flow is inventory, exposure, literacy, quiz, an optional policy, then export of an illustrative Evidence Pack.',
    },
    {
      label: 'What it demonstrates',
      text: 'Product development, user experience and product thinking, and the design of an educational digital walkthrough. It does not demonstrate a compliance service.',
    },
    {
      label: 'Status and limitations',
      text: 'Educational research prototype. Not a compliance service, not certification, and not an operational product.',
    },
  ],
}

export const TRIANGORA_CAPTION =
  'Sample report · original submission, claim register, and verdicts · illustrative fictional data'

export const TRIANGORA_BLURB = FEATURED_PROJECTS.triangora.blurb

export const MONOPATI_ONGOING =
  'Monopati · further development — applied AI on a commercial foundation. Completed OpenAI Academy learning programmes in AI Foundations, Applied AI Foundations and Scope AI Solutions. Power Platform next.'

/** Hero — short portfolio framing (identity over storefront disclaimers). */
export const HERO_PORTFOLIO_LINE =
  'Independent professional portfolio · Non-commercial research and prototypes'

/** Footer uses NONCOMMERCIAL_LINE (full reskilling posture). */
export const NONCOMMERCIAL_LINE =
  'Personal reskilling · Non-commercial · Not a product for sale · No accounts / no billing'

export const CONTACT_HEADLINE = "Let's talk about problems worth solving."

export const CONTACT_BODY =
  'Commercial experience is the foundation. Applied AI prototypes show how I extend it.'

export const MONOPATI_LINK_LABEL = 'View study progress →'

/** Homepage — professional expertise entry (not a prototype card). */
export const COMMERCIAL_PATH_HOME = {
  eyebrow: 'Commercial Expertise & Methodology',
  title: 'Commercial Path',
  body:
    'An original commercial decision and execution framework developed from years of international industrial B2B sales management experience. It brings together practical commercial knowledge, strategic thinking and professional judgement into structured guidance for better commercial decisions and execution.',
  cta: 'Explore Commercial Path',
}

/** Case page — /work/commercial-path */
export const COMMERCIAL_PATH_CASE = {
  eyebrow: 'Professional expertise · Methodology',
  title: 'Commercial Path',
  subline:
    'International B2B Commercial Excellence — from customer understanding to profitable commercial execution. An original decision and execution framework, not a rigid rulebook.',
  origin: {
    label: 'Professional origin and background',
    paras: [
      'Commercial Path is the systematisation of professional experience built across years of international industrial B2B sales management — working with customers, markets, pricing, negotiations, channels and commercial performance in real operating conditions.',
      'It is original professional work: accumulated commercial knowledge and judgement structured into a coherent methodology. It is not an institutional programme, an accredited course, a consultancy offering, or a product for sale.',
    ],
  },
  challenges: {
    label: 'Commercial challenges and knowledge areas',
    paras: [
      'International B2B work requires clear thinking under incomplete information: who is really in-market, what the buyer is comparing (including doing nothing), how value is understood across a committee, whether economics support a quote, and how execution and improvement actually happen.',
    ],
    items: [
      'Commercial strategy and market intelligence',
      'Customer and account management',
      'Value proposition and solution selling',
      'Pricing, commercial economics and negotiation',
      'International trade and channel management',
      'Sales execution and commercial excellence',
      'Performance management and continuous improvement',
      'Digital transformation and applied AI as process leverage — after the commercial problem is clear',
    ],
  },
  methodology: {
    label: 'Methodology — five stages',
    paras: [
      'The framework organises commercial work as a repeatable decision and execution path. Principles travel; application depends on customer, market, model, resources, objectives and constraints.',
    ],
    stages: ['UNDERSTAND', 'ASSESS', 'VALIDATE', 'EXECUTE', 'IMPROVE'],
  },
  demonstrates: {
    label: 'What this work demonstrates',
    items: [
      'International B2B commercial expertise and professional judgement',
      'Ability to turn lived commercial practice into structured method',
      'Knowledge architecture: stages, disciplines, lessons and practical instruments designed for use',
      'Digital knowledge-experience development — a private learning and decision-support environment built to hold the playbook',
      'Clear separation between private professional methodology and any later educational selection for external audiences',
    ],
  },
  purpose: {
    label: 'Practical purpose and audiences',
    paras: [
      'Internally, Commercial Path is my complete professional playbook and working environment for commercial learning and decision support.',
      'Separately, a curated educational selection supports people without dedicated commercial expertise — founders, specialists moving into commercial roles, and technical or product professionals who need practical guidance. That external material is not the complete playbook.',
    ],
  },
  educationalCta: {
    label: 'Explore the educational edition',
    href: '/commercial-path',
    note: 'Selected articles and worksheets — distinct from this professional case page.',
  },
  limitations: {
    label: 'Limitations and boundaries',
    items: [
      'Not a consultancy service, certification or accredited programme',
      'Not a commercial product for sale; portfolio presentation is non-commercial / reskilling posture',
      'Not a complete public release of the private methodology, lessons, assessments or working instruments',
      'The private Commercial Path application remains offline and is not hosted or linked from this site',
      'Examples used in the framework are illustrative or synthetic — not confidential employer or customer material',
    ],
  },
}

/** GRYPS hiring case — /work/gryps. Homepage stays frozen; depth lives here. */
export const GRYPS_CASE = {
  eyebrow: 'Featured case study · Model v0.4',
  title: 'GRYPS',
  subline:
    'Complex business problem → research → methodology → decision-support prototype. A live Resilience Signature for Nordic / Arctic remote connectivity resilience.',
  proves:
    'End-to-end judgment under hard constraints: define the problem, evaluate what data can honestly support, design a scoring methodology, ship a closed loop (assess → score → rank → document), and document limitations. Not a slide deck. Not commercial procurement advice.',
  problem: {
    label: 'Business problem and context',
    paras: [
      'Remote industrial and safety-critical operations in Nordic and Arctic environments often depend on a single connectivity path — typically one LEO or terrestrial link with little structured visibility into what fails when that path degrades.',
      'Operators and planners still need a fast, auditable resilience read: what is the site’s exposure, what are the ranked backups, and what assumptions sit under the number. Today that answer often arrives as a consultancy narrative, a vendor deck, or informal tribal knowledge — late, opaque, and hard to compare across sites.',
    ],
  },
  why: {
    label: 'Why the problem matters',
    paras: [
      'Connectivity failure at a remote site is not only a technical inconvenience. It affects autonomy, safety posture, operational continuity and the commercial cost of downtime.',
      'False precision is as dangerous as no analysis. A score that looks authoritative but rests on live RF pretence, hidden assumptions or LLM-generated grades misleads decision-makers. The business need is literacy and structured comparison — not a fake NOC.',
    ],
  },
  research: {
    label: 'Research and approach',
    paras: [
      'I started from the operational question, not from a model catalogue: what would a decision-maker need in one minute to reason about resilience without waiting for a full study?',
      'That led to a closed loop — assess site profile → score with a deterministic Model v0.4 → rank connectivity options → document a Resilience Signature — before stack choices. Optional AI prose may explain; it must never move the grade.',
      'Research constraints I accepted up front: no live RF feeds; honest labelling of seed / illustrative data on the demo path; methodology and limitations published alongside the prototype.',
    ],
  },
  role: {
    label: 'My role and decisions',
    paras: [
      'Solo product framing, methodology, scoring logic, Advisor UX and end-to-end ship of the research prototype.',
      'Decisions that were mine: keep Model v0.4 deterministic; refuse to let optional LLM output rewrite the Signature number; gate email behind the longer report after the initial result; treat mission priorities as re-ranking options, not rewriting the score; document assumptions instead of implying validated procurement advice.',
    ],
  },
  architecture: {
    label: 'Architecture and technology',
    paras: [
      'The system is the loop. Stack is evidence, not the headline: Next.js application, Neon (EU) for persistence where needed, MapLibre for geographic context, optional GroqCloud for prose that cannot alter the score, deployed on Vercel.',
      'Logic stays interchangeable — another model or map library should not redefine what a Signature means. The hiring proof is the closed decision-support object, not a wall of vendor logos.',
    ],
    stack: 'Next.js · Neon (EU) · MapLibre · optional GroqCloud · Vercel',
  },
  demonstration: {
    label: 'Demonstration and outputs',
    paras: [
      'Open the Advisor, set latitude / longitude and an operational profile (providers, autonomy, criticality), generate a Signature in about a minute — no account or email for the initial result.',
      'Output: Resilience Signature with score, grade, risks and ranked options (Model v0.4). Reference scenario on this portfolio: remote-operated mining · 83 · B · Rec #1 OneWeb · 85. Status UX uses a compact R&D PROTOTYPE / T&K-PROTOTYYPPI chip — not a commercial banner. The Path A motion panel (Score 47 · Grade D) is a separate illustrative freeze; the Advisor produces a live assessment.',
    ],
  },
  limitations: {
    label: 'Limitations and what I would improve',
    items: [
      'Not live RF monitoring, NOC telemetry, SLAs or commercial connectivity advice',
      'Seed / synthetic research data where noted — illustrative, not production site inventory',
      'Non-commercial research / skill demo — no SaaS, accounts or billing',
      'Would next: tighten seed-data labelling in the UI, expand scenario coverage, and keep the score non-negotiable under any AI prose path',
    ],
  },
  skills: {
    label: 'Skills demonstrated',
    items: [
      'Complex business problem definition in industrial / OT context',
      'Research and honest data-source evaluation',
      'Decision-support methodology and scoring / prioritisation logic',
      'Systems thinking and product framing (closed loop before stack)',
      'Applied AI used under constraints (explanation only; never owns the grade)',
      'End-to-end prototype development and transparent limitation documentation',
    ],
  },
}

export const BID_CASE = {
  title: 'Applying AI to International B2B Commercial Processes',
  subline:
    'How applied AI could support international sales, pricing and commercial operations when many markets and accounts have to move together.',
  context: {
    label: 'Commercial context',
    paras: [
      'International B2B work across multiple markets and customer accounts depends on keeping customer requirements, commercial terms and internal conditions aligned. Pricing, contracts, demand and delivery pass through sales, planning, supply chain, logistics and customer service before a commitment is made.',
    ],
  },
  challenges: {
    label: 'Where friction shows up',
    items: [
      'Commercial information is spread across documents, inboxes and teams, so the current position is not obvious.',
      'Customer requirements, commercial terms and internal conditions are compared by hand.',
      'Missing information and inconsistencies surface late, close to a decision or a customer commitment.',
      'Useful history — earlier terms, pricing positions and account context — is hard to retrieve when it is needed.',
    ],
  },
  approach: {
    label: 'AI applications that could help',
    paras: [
      'The applications below would prepare the work. Pricing approvals, contractual commitments and customer negotiations would stay with the people responsible.',
    ],
    items: [
      'Extract and structure information from commercial documents.',
      'Compare customer requirements, commercial terms and internal conditions.',
      'Support pricing and contract review.',
      'Flag missing information, inconsistencies and risks before a decision.',
      'Make historical commercial information easier to find.',
      'Support preparation of commercial proposals.',
    ],
  },
  value: {
    label: 'Business value this could support',
    items: [
      'Clearer visibility of what is known, open or missing across an account.',
      'Steadier coordination between commercial and operational teams.',
      'Faster preparation of the material a decision needs.',
      'Fewer omissions in proposals, pricing reviews and customer commitments.',
    ],
  },
  summary: {
    label: 'Illustrative decision summary',
    note: 'One-page skill demonstration. This is not a client deliverable and not a consultancy offer. Read the example account file first, then the method notes.',
    howToRead: [
      { label: 'Known', text: 'Written in the documents and consistent enough to use.' },
      { label: 'Open', text: 'Present, but unresolved, incomplete or in conflict.' },
      { label: 'Missing', text: 'Needed for the review, and not in the documents.' },
    ],
    packet: {
      label: 'Example account file',
      badge: 'Illustrative example · not a real account',
      intro:
        'An account file is the set of documents gathered for one account before a commercial decision. This example uses four short documents. Read what they say, then the known, open and missing summary. The summary prepares a review. It is not an approval.',
      decision:
        'Decision under review: does the commercial team have enough consistent information to start a terms and contract review? The commitment itself stays with the people responsible.',
      documentsLabel: 'What the example documents say',
      splitLabel: 'Known, open and missing summary',
      documents: [
        {
          name: 'Requirement note',
          items: [
            'Product family: cold-rolled steel coil.',
            'Delivery markets: Finland and Germany.',
            'Requested window: 8–19 March 2027.',
            'Requested volume: 120 units.',
            'Quality specification named: QS-240. No revision date.',
          ],
        },
        {
          name: 'Draft commercial terms',
          items: [
            'Incoterms: CIP, named destination.',
            'Payment timing: 30 days from invoice.',
            'Listed delivery market: Finland only.',
            'Volume: 100 units.',
            'Delivery window: 8–19 March 2027.',
          ],
        },
        {
          name: 'Internal supply note',
          items: [
            'A production slot for 8–19 March 2027 is feasible for this product family.',
            'The note does not split dates by market.',
          ],
        },
        {
          name: 'Earlier agreement extract',
          items: [
            'Previous Incoterms: CIP, named destination.',
            'Previous payment timing: 45 days from invoice.',
          ],
        },
      ],
      groups: [
        {
          id: 'known',
          label: 'Known',
          hint: 'Written in the documents and consistent enough to use.',
          items: [
            'Product family: cold-rolled steel coil.',
            'Requested window and production feasibility both name 8–19 March 2027.',
            'Incoterms: draft terms and the earlier extract both say CIP, named destination.',
            'Draft terms state payment timing: 30 days from invoice.',
            'Requirement note names two delivery markets: Finland and Germany.',
          ],
        },
        {
          id: 'open',
          label: 'Open',
          hint: 'Present, but unresolved, incomplete or in conflict.',
          items: [
            'Volume: requirement note 120 units; draft terms 100 units.',
            'Payment timing: draft terms 30 days; earlier agreement 45 days. No note names the intended timing.',
            'Delivery market: requirement note names Finland and Germany; draft terms list Finland only.',
            'Quality specification QS-240 is named, with no revision date.',
            'Finland and Germany may need different delivery dates. No owner is named for that exception.',
          ],
        },
        {
          id: 'missing',
          label: 'Missing',
          hint: 'Needed for the review, and not in the documents.',
          items: [
            'Credit confirmation.',
            'Final delivery addresses for Finland and Germany.',
            'Written confirmation of the QS-240 revision.',
            'Internal approval status for any exception to standard terms.',
            'Named owner for the next account conversation.',
          ],
        },
      ],
      reading:
        'This example is not ready for a terms and contract review. Incoterms and the production window agree. Volume, payment timing and the listed delivery market do not. Credit confirmation, delivery addresses, the specification revision, exception approval and a named owner are still missing.',
      staysWithPeople:
        'Approvals, contractual commitments and negotiations stay with the people responsible. This summary prepares the review. It does not close it.',
    },
    items: [
      {
        label: 'Business question',
        text: 'When commercial information is spread across documents, inboxes and teams, what can a decision-maker know before a terms or contract commitment?',
      },
      {
        label: 'Current state',
        text: 'International B2B work depends on keeping requirements, commercial terms and internal conditions aligned. Those items are still compared by hand. Missing information and inconsistencies often surface late, and earlier terms are hard to retrieve when a decision is close.',
      },
      {
        label: 'Sources used',
        text: 'The public case text, plus one illustrative account file written for this page. No confidential employer figures, no real account, and no live system extract.',
      },
      {
        label: 'Finding',
        text: 'The useful first job is preparation, not automation of the decision. A structured summary can show what is known, open or missing across an account. Approvals, contractual commitments and negotiations stay with the people responsible.',
      },
      {
        label: 'Tool versus custom',
        text: 'A market document tool or a general language model can extract and regroup text for a first literacy pass. A custom workflow is only worth considering later if the same comparison must be repeated, with named sources, a stable field list and a human approval step. Extracted text can be incomplete, a model can misread a term, and neither path replaces the person who owns the commitment. This page does not select a vendor and does not claim a deployment.',
      },
      {
        label: 'Unknowns',
        text: 'Which documents a real account would include. Whether historical terms are stored in a retrievable system. How often late inconsistencies change a commercial outcome.',
      },
      {
        label: 'Next step',
        text: 'Use this example account file as the starting point. A tool is useful only if it rebuilds the same known, open and missing summary from the same documents without hiding a gap.',
      },
    ],
    limitation:
      'Illustrative learning summary. Not a site survey of a company process, not a measured productivity result, and not advice to select software. Personal reskilling project · Non-commercial · Not a product for sale · No accounts / no billing.',
  },
}

export const CV_PATH = '/Henrique_Moreira_CV.pdf'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/hqemoreira'
export const GITHUB_URL = 'https://github.com/hqemoreira'
export const EMAIL = 'hqe.moreira@gmail.com'
