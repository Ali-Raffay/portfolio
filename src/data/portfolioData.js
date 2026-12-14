export const personalInfo = {
  name: 'Reckson',
  role: 'System Architect Engineer',
  focus: 'GoHighLevel and CRM automation',
  bio: "GHL Specialist who builds automation systems that turn \"we'll follow up\" into \"they already booked.\" Improved response time by 70% and lifted show-up rates by 18–25% using segmentation, workflows, and clean pipeline logic. Automations stay consistent even when humans do not.",
  email: 'raffayrizvi2005@gmail.com',
  phone: '+92 312 792 2605',
  phoneHref: '+923127922605',
  github: 'https://github.com/Ali-Raffay',
  linkedin: 'https://www.linkedin.com/in/ali-raffay-8588b8399',
  // A city is enough for a public page; the full street address was removed.
  location: 'Multan, Pakistan',
  availability: 'Freelance and full-time',
  // Paste a booking page here (for example a GoHighLevel calendar link). While it is empty,
  // the "Book a call" buttons become "Get in touch" and go to the contact form instead.
  bookingUrl: '',
}

// Hero proof row. Each figure appears once on the page.
export const proof = [
  { value: '400+', label: 'workflows shipped' },
  { value: '70%', label: 'faster lead response' },
  { value: '4', label: 'US healthcare clients' },
]

export const skills = [
  { category: 'GHL and automation', items: ['GHL funnels', 'GHL workflows and automations', 'Pipelines and lifecycle messaging'] },
  { category: 'Integration tools', items: ['Make', 'Zapier'] },
  { category: 'Support and design', items: ['Tech support', 'Adobe Illustrator'] },
]

export const education = [
  {
    title: "Bachelor's in Data Science",
    org: 'BZU Multan',
    years: '2020–2024',
    description: 'Four-year program focused on data analytics, machine learning and statistical computing.',
  },
  {
    title: 'Intermediate FSc, pre-engineering',
    org: 'Kips College Multan',
    years: '2018–2020',
    description: 'Mathematics and sciences.',
  },
]

export const experience = [
  {
    title: 'CRM and automation associate',
    org: 'Executions.io · delivery partner for Solid Ground Agency',
    years: '2026–now',
    summary: 'GoHighLevel builds and audits for Solid Ground Agency’s US healthcare clients, reported weekly.',
    description:
      'Build and audit GoHighLevel systems for Solid Ground Agency’s US healthcare clients: intake pipelines, insurance verification flows, booking flows, hiring forms and sending domains. Rebuilt a 71-page client website on Elementor Pro, audited three live accounts, and report to the agency every week.',
  },
  {
    title: 'VA and automations expert',
    org: 'GHL Mastery',
    years: '2025–2026',
    summary: 'End-to-end workflow delivery: 35% fewer revisions and 60% fewer missed-trigger issues.',
    description:
      'Own end-to-end workflow delivery across client accounts: triggers, tagging, pipeline movement and lifecycle messaging. Shipped 400+ production workflows, cutting revisions by 35% and reducing missed-trigger issues by 60%.',
  },
  {
    title: 'Marketing automations and system build expert',
    org: 'Leadstacker',
    years: '2023–2025',
    summary: 'Funnels and nurture automations: 22% better lead-to-appointment conversion, 15–30% more replies.',
    description:
      'Built funnels and nurture automations that improved lead-to-appointment conversion by 22% and increased reply rates by 15–30% through smarter timing and segmentation. Set up pipeline reporting that made performance visible without extra meetings.',
  },
]

export const stats = [
  { value: '400+', label: 'Production workflows shipped' },
  { value: '70%', label: 'Faster lead response time' },
  { value: '18–25%', label: 'Higher appointment show-up rate' },
  { value: '35%', label: 'Fewer workflow revisions' },
]

export const projects = [
  {
    id: 1,
    name: 'CMi Handyman Services',
    kind: 'Lead generation funnel',
    shortDesc:
      'A single-page service funnel for a handyman company serving the Carolinas and Georgia, built to turn homeowners into scheduled jobs.',
    fullDesc:
      'A marketing and lead capture funnel built for CMi Handyman Services. The page opens with a hero aimed at homeowners in the Carolinas and Georgia and establishes credibility with the company’s numbers: 500+ customers, 98% satisfaction and 2,000+ jobs completed. Visitors move through services, pricing, why CMi, service area and the contact form. It includes 10 categorized service showcases, simple time-block pricing packages and a lead form that accepts photos for faster scheduling. Service area logic handles different job types based on travel radius.',
    tech: ['GoHighLevel', 'LeadConnector', 'WebP optimization', 'CRM routing', 'Custom domain'],
    live: 'https://handyman.cleanmetro.com/',
    domain: 'handyman.cleanmetro.com',
    image: '/cmi-handyman.png',
  },
  {
    id: 2,
    name: 'Blue Collar Board™',
    kind: 'Invitation funnel for a private boardroom',
    shortDesc:
      'An invite-only membership funnel for a peer advisory board where business owners pressure-test real decisions.',
    fullDesc:
      'Blue Collar Board™ is an invite-only peer advisory concept positioned as a decision room for professionals whose decisions carry real consequences. The multi-page architecture has dedicated sections for board standards, placement and invitation, and virtual versus local boards. Executive copy and a restrained layout qualify business owners and executives across industries before they apply.',
    tech: ['GoHighLevel', 'Multi-page architecture', 'Cloudflare', 'Omnichannel integration', 'Lead management'],
    live: 'https://bluecollarboard.io/',
    domain: 'bluecollarboard.io',
    image: '/blue-collar-board.png',
  },
  {
    id: 3,
    name: 'Appointment booking system',
    kind: 'Lead generation and booking automation',
    shortDesc:
      'Six connected automation layers that take a lead from capture to a booked, reminded appointment without manual work.',
    fullDesc:
      'A multi-stage automation system that generates qualified leads and converts them into booked appointments without manual intervention. Six layers work together: lead capture, AI lead qualification, an automated booking flow with SMS and email reminders, re-engagement sequences, CRM integration and analytics reporting. The architecture reduces manual effort while raising lead-to-appointment conversion.',
    tech: ['Make / Zapier', 'GoHighLevel / HubSpot', 'Claude API', 'Twilio / SendGrid', 'GA4'],
    flow: [
      { label: 'Lead capture', tool: 'Make / Zapier' },
      { label: 'AI qualification', tool: 'Claude API' },
      { label: 'Booking and reminders', tool: 'Twilio / SendGrid' },
      { label: 'Re-engagement', tool: 'Sequences' },
      { label: 'CRM sync', tool: 'GHL / HubSpot' },
      { label: 'Reporting', tool: 'GA4' },
    ],
  },
  {
    id: 4,
    name: 'End-to-end lead generation system',
    kind: 'Funnels, AI engagement and attribution',
    shortDesc:
      'Funnel automation, AI inbound and outbound engagement, ad attribution and live reporting, synced into one sheet.',
    fullDesc:
      'A lead generation system that combines automated funnels, AI-driven inbound and outbound engagement, ad tracking and data syncing into Google Sheets. GoHighLevel runs the funnels, an AI setup handles appointment booking and nurturing, and the Facebook Pixel provides attribution. Make centralizes the data for real-time reporting.',
    tech: ['GoHighLevel', 'AI engagement', 'Facebook Ads / Pixel', 'Make', 'Google Sheets'],
    flow: [
      { label: 'Funnel', tool: 'GoHighLevel' },
      { label: 'AI engagement', tool: 'Inbound + outbound' },
      { label: 'Booking and nurture', tool: 'GoHighLevel' },
      { label: 'Ad attribution', tool: 'Facebook Pixel' },
      { label: 'Data sync', tool: 'Make' },
      { label: 'Live reporting', tool: 'Google Sheets' },
    ],
  },
]

// ---------------------------------------------------------------------------
// Solid Ground Agency work. Every number below comes from a client report,
// QA checklist or audit (Nov 2026). See the Experience Document for sources.
// ---------------------------------------------------------------------------

export const agency = {
  name: 'Solid Ground Agency',
  via: 'Executions.io',
  since: 'Oct 2026',
  summary:
    'Solid Ground Agency handles marketing, recruiting and CRM systems for its clients, including several US ABA therapy providers. I deliver the GoHighLevel, website and SEO side of that work for four of them, with tasks in ClickUp, updates in Slack and a written report to the agency every week.',
}

export const clients = [
  {
    id: 'sunshine',
    name: 'Sunshine Advantage',
    sector: 'ABA therapy · 6 states, 1 clinic in NJ',
    status: 'Live since Nov 30, 2026',
    headline: 'A 71-page site rebuilt, and every family booking routed through GoHighLevel.',
    metrics: [
      { value: 71, label: 'pages rebuilt in Elementor Pro' },
      { value: 109, label: 'link destinations checked before launch' },
      { value: 76, label: 'clinic ZIP codes driving the tour option' },
      { value: 6, label: 'state job pages, each with its own GHL form' },
    ],
    work: [
      'Migrated the site from Oxygen to Elementor Pro on staging, fixed about 51 links that leaked to the live site, and planned the push to live',
      '“Talk to Us” booking flow: one button, one form, three live GHL calendars, a clinic tour shown only for nearby ZIP codes',
      'Six BCBA job pages with state-specific SEO, six GHL application forms, all wired into the hiring workflow',
      'Audited the live sub-account (73 workflows, 96 email templates, 55 tags) and built a snapshot checklist to replicate it',
      'SEO updates on 7 service pages: H1s, Rank Math meta, new FAQ sections',
      'Lead-source sheet from the GHL Attribution Report, reconciled month by month',
    ],
    tags: ['GoHighLevel', 'WordPress', 'Elementor Pro', 'Rank Math', 'GTM', 'Snapshots'],
  },
  {
    id: 'power-aba',
    name: 'Power ABA',
    sector: 'ABA therapy · English and Spanish',
    status: 'Rebuild approved, Nov 2026',
    headline: 'Intake rebuilt around one coordinator in a single week.',
    metrics: [
      { value: 60, label: 'workflows audited' },
      { value: 16, label: 'pipeline stages mapped' },
      { value: 48, label: 'hour deadline on insurance checks', suffix: 'h' },
      { value: 2, label: 'languages, switching automatically' },
    ],
    work: [
      'Set the account up from the proven Sunshine snapshot, then audited every pipeline, workflow and custom value',
      'Routed every new lead to the intake coordinator and switched off a rule that sent leads outside the company',
      'Insurance verification flow: tag, staff alert, task due in 48 hours, daily reminders that stop on completion',
      'Dedicated sending domain with SPF, DKIM, DMARC and MX records in Cloudflare',
      'Consultation calendar split by type, each alerting the right inbox, with 24 h and 1 h reminders',
      'English and Spanish forms and surveys, plus new copy for every staff alert and confirmation',
    ],
    tags: ['GoHighLevel', 'Workflows', 'LC Email', 'Cloudflare DNS', 'Bilingual forms'],
  },
  {
    id: 'team-abi',
    name: 'Team ABI',
    sector: 'ABA therapy provider',
    status: 'Audit delivered, Nov 2026',
    headline: 'A full audit of a live intake system, turned into a training deck.',
    metrics: [
      { value: 56, label: 'findings logged with severity and fix' },
      { value: 182, label: 'custom fields reviewed' },
      { value: 68, label: 'tags reviewed' },
      { value: 24, label: 'slide training deck for the team' },
    ],
    work: [
      'Reviewed a 14-stage pipeline, 13 workflows, calendars, forms, surveys and 9 users',
      'Found the account had no phone number, so every SMS step was failing silently',
      'Caught an assessment workflow posting to a placeholder webhook instead of CentralReach',
      'Flagged surveys with no workflow, reschedules counted as “Showed”, and nurture with no exit goal',
      'Reviewed the redesigned website on staging and caught two launch blockers',
    ],
    tags: ['GoHighLevel', 'Audit', 'Webhooks', 'A2P 10DLC', 'WordPress'],
  },
  {
    id: 'sos-aba',
    name: 'SOS ABA',
    sector: 'ABA therapy · launching in CT',
    status: 'Onboarding, Nov 2026',
    headline: 'Onboarding a new practice and scoping the system to build.',
    metrics: [],
    work: [
      'Ran the onboarding call to scope the system',
      'Built the intake questionnaire: business details for local listings, story, services, ages and areas served',
    ],
    tags: ['Onboarding', 'Discovery'],
  },
]

export const caseStudies = [
  {
    id: 'sunshine-booking',
    clientId: 'sunshine',
    client: 'Sunshine Advantage',
    keyStat: { value: '71', label: 'pages rebuilt and checked before launch' },
    also: [
      'Audited the live sub-account (73 workflows, 96 email templates, 55 tags) and built a snapshot checklist to replicate it',
      'SEO updates on 7 service pages: H1s, Rank Math meta, new FAQ sections',
      'Lead-source sheet from the GHL Attribution Report, reconciled month by month',
    ],
    kind: 'Website migration and booking flow',
    title: 'One booking path for a six-state ABA provider',
    result: '71 pages live on Nov 30, 2026; every family booking runs through GoHighLevel.',
    problem:
      'Families met scattered contact and scheduling buttons on an old Oxygen site, and the CEO wanted one simple way to reach the team.',
    steps: [
      'Rebuilt the site on staging and fixed about 51 links leaking to the live site',
      'Built the “Talk to Us” flow: one button, one form, then Mya, intake, or both',
      'Loaded 76 clinic ZIP codes so the tour option shows only for nearby families',
      'Moved all bookings to three live GHL calendars when the client’s own hub wasn’t ready',
      'Built six state job pages and forms without touching the live forms',
      'Checked 71 pages and 109 links, then pushed staging to live',
    ],
    flow: [
      { label: 'Talk to Us', meta: 'One button on every page' },
      { label: 'Let’s Get Started', meta: 'GHL form, CEO’s fields only' },
      { label: 'ZIP check', meta: '76 clinic ZIP codes' },
      { label: 'Mya · Intake · Tour', meta: '3 live GHL calendars' },
      { label: 'One confirmation', meta: 'Booked in GHL' },
    ],
    stack: ['WordPress', 'Elementor Pro', 'WP Staging Pro', 'Rank Math', 'GoHighLevel', 'Google Tag Manager'],
  },
  {
    id: 'power-intake',
    clientId: 'power-aba',
    client: 'Power ABA',
    keyStat: { value: '48 h', label: 'deadline on every insurance check' },
    also: [
      'Consultation calendars with 24 h and 1 h reminders, each alerting the right inbox',
      'New copy for every staff alert and confirmation, in English and Spanish',
    ],
    kind: 'Intake automation',
    title: 'An intake system rebuilt around one coordinator',
    result: 'One owner for every lead, a 48-hour insurance deadline, and email from a verified domain.',
    problem:
      'The account was copied from another company. Leads were reassigned by county to staff outside Power ABA, and the insurance workflow belonged to another team.',
    steps: [
      'Audited 60 workflows and three pipelines, then set up from a proven snapshot',
      'Sent every new lead to the intake coordinator and removed the county reassignment',
      'Built insurance verification with a 48-hour task and daily reminders',
      'Split consultations by type so each alerts the right inbox',
      'Made forms and surveys switch between English and Spanish',
      'Set up lc.power-aba.com with SPF, DKIM and DMARC',
    ],
    flow: [
      { label: 'Insurance form', meta: 'English or Spanish' },
      { label: 'Assign + tag', meta: 'Intake coordinator' },
      { label: 'Staff alert', meta: 'New VOB request' },
      { label: 'Task, 48 h', meta: 'Daily reminder' },
      { label: 'Done', meta: 'Reminders stop' },
    ],
    stack: ['GoHighLevel workflows', 'Calendars', 'Surveys', 'Snapshots', 'LC Email', 'Cloudflare DNS'],
  },
  {
    id: 'abi-audit',
    clientId: 'team-abi',
    client: 'Team ABI',
    keyStat: { value: '56', label: 'findings, each with severity and fix' },
    also: ['Reviewed the redesigned website on staging and caught two launch blockers'],
    kind: 'System audit',
    title: 'A 56-finding audit of a live intake system',
    result: 'Every finding sized and prioritised, and a 24-slide deck that trains the team.',
    problem:
      'Every workflow was published, yet families slipped through and nobody could say why. No one had looked at the whole system end to end.',
    steps: [
      'Reviewed the 14-stage pipeline, 13 workflows, forms, surveys, 68 tags and 182 custom fields',
      'Logged 45 findings, then 11 more in a follow-up, each with severity, fix and effort',
      'Ranked the blockers: no phone number, a dead webhook, unconnected surveys',
      'Turned the audit into a 24-slide training deck',
    ],
    flow: [
      { label: 'No phone number', meta: 'Every SMS step failing' },
      { label: 'Placeholder webhook', meta: 'Data never reached CentralReach' },
      { label: 'Surveys unconnected', meta: 'Families missed' },
      { label: 'Reschedule = Showed', meta: 'Show rate inflated' },
      { label: 'No exit goals', meta: 'Booked families still nurtured' },
    ],
    stack: ['GoHighLevel', 'Pipelines', 'Workflows', 'Webhooks', 'A2P 10DLC'],
  },
  {
    id: 'api-audit',
    client: 'Agency client account',
    keyStat: { value: '6,405', label: 'contacts checked through the GHL API' },
    kind: 'Custom tooling',
    title: 'Email history for 6,405 contacts, via the GHL API',
    result: 'A report of who had ever replied, where GoHighLevel workflows can’t look back.',
    problem:
      'A client wanted to re-engage leads who had never replied. Workflows only react to new events, and checking thousands of conversations by hand wasn’t realistic.',
    steps: [
      'Pulled opportunities by pipeline and stage through GHL API v2',
      'Read every conversation and counted only real inbound replies',
      'Wrote a CSV report first; tagging only after a human check',
      'Used new audit tags so no existing workflow would fire',
      'Handled rate limits with retries; 13 tests pass',
    ],
    flow: [
      { label: 'Opportunities', meta: '/opportunities/search' },
      { label: 'Conversations', meta: '/conversations/search' },
      { label: 'Messages', meta: 'Inbound only, no bounces' },
      { label: 'CSV report', meta: 'Dry run by default' },
      { label: 'Audit tags', meta: 'After a human check' },
    ],
    stack: ['Python', 'GoHighLevel API v2', 'requests', 'VS Code', 'Claude Code'],
  },
]

// Each skill lists the clients where it was used (ids from `clients`, or 'earlier' for past roles).
export const stackGroups = [
  {
    group: 'CRM and automation',
    items: [
      { name: 'GoHighLevel workflows', used: ['sunshine', 'power-aba', 'team-abi', 'earlier'] },
      { name: 'Pipelines and stages', used: ['sunshine', 'power-aba', 'team-abi', 'earlier'] },
      { name: 'Calendars and booking', used: ['sunshine', 'power-aba', 'team-abi'] },
      { name: 'Forms and surveys', used: ['sunshine', 'power-aba', 'team-abi'] },
      { name: 'Snapshots and replication', used: ['sunshine', 'power-aba'] },
      { name: 'Account audits', used: ['sunshine', 'power-aba', 'team-abi'] },
      { name: 'Make', used: ['earlier'] },
      { name: 'Zapier', used: ['earlier'] },
    ],
  },
  {
    group: 'Messaging and compliance',
    items: [
      { name: 'Sending domains (SPF, DKIM, DMARC)', used: ['power-aba'] },
      { name: 'A2P 10DLC', used: ['team-abi', 'earlier'] },
      { name: 'SMS consent and DND', used: ['sunshine', 'power-aba'] },
      { name: 'Bilingual messaging', used: ['power-aba', 'team-abi'] },
    ],
  },
  {
    group: 'APIs and data',
    items: [
      { name: 'GHL API v2 (Python)', used: ['api'] },
      { name: 'Webhooks', used: ['team-abi'] },
      { name: 'Google Tag Manager', used: ['sunshine'] },
      { name: 'Attribution reporting', used: ['sunshine'] },
      { name: 'Claude API', used: ['earlier'] },
      { name: 'GA4', used: ['earlier'] },
    ],
  },
  {
    group: 'Web and SEO',
    items: [
      { name: 'WordPress', used: ['sunshine', 'team-abi'] },
      { name: 'Elementor Pro', used: ['sunshine'] },
      { name: 'Rank Math SEO', used: ['sunshine'] },
      { name: 'Cloudflare', used: ['power-aba', 'earlier'] },
      { name: 'Staging and go-live', used: ['sunshine', 'team-abi'] },
      { name: 'GHL funnels', used: ['earlier'] },
    ],
  },
]

export const stackFilters = [
  { id: 'all', label: 'All' },
  { id: 'sunshine', label: 'Sunshine Advantage' },
  { id: 'power-aba', label: 'Power ABA' },
  { id: 'team-abi', label: 'Team ABI' },
  { id: 'api', label: 'API tooling' },
  { id: 'earlier', label: 'Earlier roles' },
]
