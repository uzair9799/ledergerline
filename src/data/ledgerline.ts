export type ServiceCategory = 'all' | 'tax-compliance' | 'incorporation' | 'licenses';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  cadence: string;
  summary: string;
  description: string;
  deliverables: string[];
  documentsRequired: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface ImpactMetric {
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  heading: string;
  quote: string;
  author: string;
  location: string;
}

export const IMAGES = {
  heroArch: '/src/assets/images/hero_ledgerline_arch_1798370880554.jpg',
  advisoryDesk: '/src/assets/images/about_advisory_desk_1798370882775.jpg',
  financialDistrict: '/src/assets/images/parallax_financial_district_1798370884155.jpg',
  taxStrategy: '/src/assets/images/service_tax_strategy_1798370882821.jpg',
  incorporationTower: '/src/assets/images/service_incorporation_tower_1798370881190.jpg',
  digitalArchive: '/src/assets/images/about_digital_archive_1798370880050.jpg',
} as const;

export const BRAND_LOGO = '/assets/aistudio/image_dba1272f.png';

export const COMPANY_INFO = {
  name: 'Ledgerline',
  legalName: 'Ledgerline Services Pvt Ltd',
  tagline: 'Rooted in Accuracy, Driven by Efficiency',
  city: 'Jaipur',
  addressLine1: 'No. 5, 21, Lane, New Indira Colony, Jal Mahal',
  addressLine2: 'Jaipur, Rajasthan 302002',
  phoneRaw: '7691030839',
  phoneIntl: '917691030839',
  phoneDisplay: '+91 76910 30839',
  hours: 'Mon – Sat · 9:30 AM – 7:00 PM IST',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/ledgerline71/' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61586858323473' },
    { label: 'Justdial', href: 'https://jsdl.in/RSL-BNV1792894257' },
    { label: 'WhatsApp', href: 'https://wa.me/917691030839' },
  ],
} as const;

export const IMPACT_METRICS: ImpactMetric[] = [
  { value: 120, suffix: '+', label: 'Bookkeeping Clients', context: 'Active monthly retainers' },
  { value: 300, suffix: '+', label: 'GST Filings Completed', context: 'On-time GSTR-1 & 3B cycles' },
  { value: 400, suffix: '+', label: 'Tax Returns Filed', context: 'Individual & corporate ITRs' },
  { value: 250, suffix: '+', label: 'Compliance Projects', context: 'Incorporations, ROC & licenses' },
];

export const ABOUT_CHAPTERS = [
  {
    index: '01',
    title: 'Compliance as Foundation',
    body: 'In a shifting Indian regulatory environment, accurate filings and transparent books are not administrative chores—they are what allow startups and established enterprises to borrow, scale, and pass due diligence without friction.',
  },
  {
    index: '02',
    title: 'Expertise Paired with Process',
    body: 'We combine deep familiarity with GST, Income Tax, MCA, and statutory licensing frameworks with disciplined digital record-keeping so every return is reconciled before its deadline, never rushed on the final day.',
  },
  {
    index: '03',
    title: 'Personalized Advisory',
    body: 'Whether you are registering your first proprietorship, managing multi-state GST invoices, or closing annual ROC filings for a Private Limited company, you work directly with accountable professionals who know your numbers.',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'gst',
    index: '01',
    title: 'GST Services',
    category: 'tax-compliance',
    categoryLabel: 'Tax & Compliance',
    cadence: 'Monthly / Quarterly',
    summary: 'Registration, timely GSTR-1 & GSTR-3B filings, input tax credit reconciliation, and assessment support.',
    description:
      'End-to-end Goods and Services Tax advisory and filing designed to protect your input tax credits and eliminate late-fee exposure across every return cycle.',
    deliverables: [
      'New GST Registration & Amendments',
      'GSTR-1, GSTR-3B & Annual GSTR-9 Filings',
      'ITC Reconciliation against GSTR-2B',
      'E-Invoicing & E-Way Bill Advisory',
      'Notice Replies & Assessment Handling',
    ],
    documentsRequired: [
      'PAN & Aadhaar of Promoters / Directors',
      'Business Address Proof & Utility Bill',
      'Sales & Purchase Invoice Register',
      'Bank Statement / Cancelled Cheque',
    ],
    image: IMAGES.taxStrategy,
    imageAlt: 'Minimalist graphite ledger binders, steel ruler, and archival sheets on cool honed limestone',
    featured: true,
  },
  {
    id: 'company-incorporation',
    index: '02',
    title: 'Company Incorporation',
    category: 'incorporation',
    categoryLabel: 'Incorporation',
    cadence: 'One-Time Setup',
    summary: 'Private Limited, LLP, OPC, Partnership, and Sole Proprietorship registration from documentation to approval.',
    description:
      'Fast, accurate entity formation with complete MCA documentation, name reservation, digital signatures, drafting of charter documents, and post-incorporation bank readiness.',
    deliverables: [
      'Private Limited Company Registration',
      'Limited Liability Partnership (LLP) Setup',
      'One Person Company (OPC) Incorporation',
      'Partnership Firm & Sole Proprietorship',
      'DSC, DIN, PAN, TAN & COI Issuance',
    ],
    documentsRequired: [
      'Identity & Address Proof of Directors / Partners',
      'Passport-size Photographs & Email / Mobile',
      'Registered Office Proof & NOC from Owner',
      'Proposed Company Name Options & Business Activity',
    ],
    image: IMAGES.incorporationTower,
    imageAlt: 'Upward architectural view of a modern glass corporate tower against an overcast slate sky',
    featured: true,
  },
  {
    id: 'income-tax',
    index: '03',
    title: 'Income Tax',
    category: 'tax-compliance',
    categoryLabel: 'Tax & Compliance',
    cadence: 'Annual / Advance Tax',
    summary: 'Strategic tax planning, accurate ITR preparation, TDS compliance, and timely statutory submissions.',
    description:
      'Structured income tax management for salaried professionals, business owners, LLPs, and Private Limited companies—balancing lawful deductions with spotless compliance.',
    deliverables: [
      'ITR Filing (Individual, Business, LLP & Corporate)',
      'Advance Tax Computation & Reminders',
      'TDS Return Filing & Form 16 / 16A Support',
      'Capital Gains & Deductions Planning',
      'Defective Return & Notice Resolution',
    ],
    documentsRequired: [
      'PAN Card & Form 26AS / AIS Summary',
      'Bank Statements & Interest Certificates',
      'Form 16 / Salary Slips or P&L Statement',
      'Investment & Deduction Proofs',
    ],
  },
  {
    id: 'accounting-bookkeeping',
    index: '04',
    title: 'Accounting & Bookkeeping',
    category: 'tax-compliance',
    categoryLabel: 'Tax & Compliance',
    cadence: 'Ongoing Monthly',
    summary: 'Daily transaction recording, bank reconciliations, financial statements, payroll support, and management reports.',
    description:
      'Organized, audit-ready books maintained consistently every month so leadership always has clear visibility into cash flow, payables, receivables, and operating margins.',
    deliverables: [
      'Daily Sales, Purchase & Expense Entry',
      'Monthly Bank & Ledger Reconciliation',
      'Profit & Loss Statement and Balance Sheet',
      'Payroll Coordination & Vendor Tracking',
      'Audit-Ready Trial Balance & MIS Reports',
    ],
    documentsRequired: [
      'Monthly Bank & Payment Gateway Statements',
      'Sales Invoices, Bills & Expense Receipts',
      'Previous Financial Year Closing Balances',
      'Employee Attendance & Payroll Summary',
    ],
  },
  {
    id: 'annual-compliance',
    index: '05',
    title: 'Annual Compliance & ROC',
    category: 'tax-compliance',
    categoryLabel: 'Tax & Compliance',
    cadence: 'Annual / Event-Based',
    summary: 'Mandatory ROC filings, board minutes, director KYC, and statutory calendars to keep entities in good standing.',
    description:
      'Proactive corporate secretarial and annual compliance management that tracks every statutory deadline across MCA and tax portals to prevent heavy compounding penalties.',
    deliverables: [
      'ROC Annual Filings (AOC-4, MGT-7, Form 8 & 11)',
      'DIR-3 KYC for Directors & Designated Partners',
      'Auditor Appointment (ADT-1) & Board Resolutions',
      'Share Capital & Registered Office Changes',
      'Dedicated Annual Compliance Calendar',
    ],
    documentsRequired: [
      'Certificate of Incorporation, MOA & AOA / LLP Agreement',
      'Audited Financial Statements & Tax Audit Report',
      'Digital Signature Certificates of Directors',
      'Previous Year ROC Filing Acknowledgements',
    ],
  },
  {
    id: 'licenses-registrations',
    index: '06',
    title: 'Licenses & Registrations',
    category: 'licenses',
    categoryLabel: 'Licenses',
    cadence: 'Renewal-Tracked',
    summary: 'Statutory business approvals including FSSAI food license, Import Export Code (IEC), and MSME (Udyam) Registration.',
    description:
      'Frictionless documentation, portal filing, and follow-up for essential government licenses and registrations so your operations launch and expand without regulatory halts.',
    deliverables: [
      'FSSAI Basic, State & Central Food Licenses',
      'Import Export Code (IEC) Registration',
      'MSME (Udyam) Registration & Updates',
      'Shop & Establishment / Trade License Support',
      'License Renewal Tracking & Modifications',
    ],
    documentsRequired: [
      'Entity Registration Proof & Business PAN',
      'Aadhaar & Photograph of Authorised Signatory',
      'Premises Address Proof & Rental Agreement',
      'Nature of Activity / Product Category Details',
    ],
  },
];

export const PILLARS: PillarItem[] = [
  {
    index: '01',
    title: 'Dedicated Accounting',
    description:
      'Accurate, transparent, and year-round bookkeeping designed so founders always know their real financial position without wrestling spreadsheets.',
  },
  {
    index: '02',
    title: 'Year-Round Tax Consulting',
    description:
      'Well-organized tax planning aligned with the latest circulars and legal amendments, preventing year-end surprises and missed deductions.',
  },
  {
    index: '03',
    title: 'Corporate Compliance',
    description:
      'Every routine ROC filing, resolution, and statutory renewal managed end-to-end with disciplined deadline reminders.',
  },
  {
    index: '04',
    title: 'Guaranteed Filing Accuracy',
    description:
      'Multi-point verification before every return submission reduces rework, notices, and avoidable late fees across tax jurisdictions.',
  },
  {
    index: '05',
    title: 'Responsive Direct Support',
    description:
      'We remain accessible by phone, WhatsApp, and scheduled review calls whenever urgent compliance notices or filing questions arise.',
  },
  {
    index: '06',
    title: 'Digital File Archive',
    description:
      'Every filed return, incorporation certificate, challan, and statutory receipt is indexed digitally for immediate retrieval during audits or funding.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'gst-chennai',
    heading: 'Streamlined GST Filings',
    quote:
      'Ledgerline helped our business stay compliant with accurate GST filings every month. Their timely reminders and expert guidance prevented penalties and improved accuracy.',
    author: 'Operations Director',
    location: 'Client from Jaipur',
  },
  {
    id: 'bookkeeping-retail',
    heading: 'Hassle-Free Bookkeeping',
    quote:
      'With Ledgerline’s bookkeeping service, we now have clean, organized financial records. Their detailed reports helped us take faster business decisions.',
    author: 'Retail Business Owner',
    location: 'Rajasthan',
  },
  {
    id: 'compliance-startup',
    heading: 'End-to-End Compliance Support',
    quote:
      'Ledgerline handled our company compliance from start to finish — ROC filings, licenses, and tax returns. We saved time and avoided late fees completely.',
    author: 'Startup Founder',
    location: 'Jaipur',
  },
];

export const SERVICE_FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'tax-compliance', label: 'Tax & Compliance' },
  { id: 'incorporation', label: 'Incorporation' },
  { id: 'licenses', label: 'Licenses' },
];
