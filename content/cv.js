/**
 * Authoritative CV content — single source of truth for /cv and PDF generation.
 * Do not duplicate this wording elsewhere.
 */

export const cv = {
  name: 'Henrique Moreira',
  tagline:
    'International B2B Sales & Commercial Management | Pricing, Key Accounts & Agent Markets | Applied AI for Commercial Decisions',
  location: 'Espoo, Finland',
  phone: '+358 40 143 6351',
  phoneHref: 'tel:+358401436351',
  email: 'hqe.moreira@gmail.com',
  emailHref: 'mailto:hqe.moreira@gmail.com',
  linkedinLabel: 'linkedin.com/in/hqemoreira',
  linkedinHref: 'https://www.linkedin.com/in/hqemoreira',
  websiteLabel: 'henriquemoreira.eu',
  websiteHref: 'https://henriquemoreira.eu',

  profile: [
    'International B2B commercial leader with 18 years of experience at Metsä Board. Held full commercial responsibility for the entire paperboard portfolio in Portugal and managed corrugated agent-market business across Europe and MEA.',
    "Managed a multimillion-euro commercial portfolio spanning 17 markets and approximately 50 active ship-to accounts. Led pricing, negotiations, customer and agent relationships, annual agreements, forecasting and commercial performance. Exercised delegated authority to negotiate, approve and confirm annual customer agreements within the company's established approval framework, while managing global strategic accounts under centrally negotiated frameworks and coordinating their commercial execution.",
    'Combines strong commercial judgement, international account management and cross-functional coordination with an emerging focus on applied AI and digital transformation.',
  ],

  whatIBring: [
    {
      label: 'Pricing and contracts',
      detail: 'commercial strategy, negotiation, annual and multi-year agreements.',
    },
    {
      label: 'Commercial ownership',
      detail: 'independent pricing and contract decisions within delegated authority.',
    },
    {
      label: 'Global account management',
      detail:
        'customer coordination and execution within centrally negotiated global agreements.',
    },
    {
      label: 'Cross-border coordination',
      detail: 'customers, agents and internal teams across 17 markets.',
    },
    {
      label: 'Commercial insight',
      detail: 'forecasting, budgeting and reporting using SAP, BW, CRM and Power BI.',
    },
    {
      label: 'Applied AI',
      detail: 'working prototypes that turn scattered information into clearer decisions.',
    },
  ],

  employer: {
    name: 'Metsä Board',
  },

  roles: [
    {
      title: 'Sales Manager – Commercial Excellence & Customer Solutions',
      dates: '01/2018–05/2026',
      points: [
        'Delivered nearly 10% average annual sales-volume growth and nearly 3% average annual selling-price growth in Portugal, alongside over 4% annual price growth across international agent markets.',
        'Managed a commercial portfolio with €26M+ annual order inflow (2025), covering 17 markets, 50+ active ship-to accounts and 27,500+ tonnes.',
        'Exercised delegated authority to negotiate, approve and confirm annual customer agreements valued at up to €1M, within the established approval framework; larger global agreements operated under centrally negotiated frameworks.',
        'Full commercial responsibility for Portugal across the entire paperboard portfolio, and commercial management of corrugated agent-market business across Europe and MEA.',
        "Managed global strategic accounts where pricing and contractual frameworks were negotiated centrally with the customer's regional or global headquarters; coordinated customer relationships and commercial execution within those agreements.",
        'Managed pricing, negotiations, multi-year agreements, forecasting, budgeting and reporting, balancing customer value, market conditions and business performance.',
        'Coordinated customers, agents and internal teams, working closely with Supply Chain, Demand Planning, Logistics, Credit Control and Marketing.',
        'Improved commercial visibility through SAP, BW, CRM and Power BI; SAP/CRM Advanced Key User.',
      ],
    },
    {
      title: 'Sales Support Manager',
      dates: '04/2015–12/2017',
      points: [
        'Budgeting, forecasting, reporting, pricing and contract support to the Commercial Director.',
      ],
    },
    {
      title: 'Customer Service Coordinator',
      dates: '04/2008–03/2015',
      points: [
        'International order-to-delivery coordination, export documentation, CRM master data and process improvement across Sales, Mill Operations and Credit Management.',
      ],
    },
  ],

  prototypesNote:
    'Personal, non-commercial skill demonstrations. Not client deployments or products for sale.',

  prototypes: [
    {
      name: 'GRYPS (featured)',
      detail: 'Decision support for Nordic and Arctic remote connectivity resilience.',
      links: [
        { label: 'gryps.vercel.app', href: 'https://gryps.vercel.app' },
        { label: 'henriquemoreira.eu/work/gryps', href: 'https://henriquemoreira.eu/work/gryps' },
      ],
    },
    {
      name: 'Triangora',
      detail: 'Verifies existing claims through independent sources; never generates claims.',
      links: [{ label: 'triangora.vercel.app', href: 'https://triangora.vercel.app' }],
    },
    {
      name: 'Morea',
      detail: 'Educational EU AI Act Article 4 walkthrough; not a compliance service.',
      links: [{ label: 'morea-pack.vercel.app', href: 'https://morea-pack.vercel.app' }],
    },
  ],

  educationAndDevelopment: [
    'Executive Education Diploma, Sales & Strategic Commercial Leadership · Hanken Executive Education, Finland · 2025',
    'B.Soc.Sc. · Faculdade de Letras da Universidade do Porto, Portugal · 2004',
    'Certified Lean Six Sigma Green Belt.',
    'OpenAI Academy: AI Foundations, Applied AI Foundations, Scope AI Solutions.',
    'Microsoft Power Platform PL-900 and PL-200, in progress (target completion: January 2027).',
  ],

  languages:
    'Portuguese (native); English, Spanish, Catalan and French (fluent); Finnish (intermediate).',

  meta: {
    webTitle: 'Henrique Moreira — CV',
    webDescription:
      'Curriculum vitae of Henrique Moreira: international B2B sales and commercial management, pricing, key accounts, agent markets, and applied AI for commercial decisions.',
    canonical: 'https://henriquemoreira.eu/cv',
    pdfTitle: 'Henrique Moreira - CV',
    pdfAuthor: 'Henrique Moreira',
    pdfFilename: 'Henrique_Moreira_CV.pdf',
  },
}

export default cv
