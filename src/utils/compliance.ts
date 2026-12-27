import type { ServiceCategory, ServiceItem } from '../data/ledgerline';

export type EntityType = 'proprietorship' | 'llp' | 'opc' | 'pvt-ltd';

export interface ComplianceOptions {
  entityType: EntityType;
  gstRegistered: boolean;
  handlesFood: boolean;
  importsOrExports: boolean;
}

export interface ComplianceFilingItem {
  code: string;
  name: string;
  frequency: string;
  category: 'Tax' | 'Corporate' | 'License' | 'Accounting';
  note: string;
}

export interface ConsultationFormInput {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  entityType: string;
  message: string;
}

export type ConsultationFormErrors = Partial<Record<keyof ConsultationFormInput, string>>;

export function filterServicesByCategory(
  services: ServiceItem[],
  category: ServiceCategory
): ServiceItem[] {
  if (category === 'all') return services;
  return services.filter((item) => item.category === category);
}

export function getComplianceChecklist(options: ComplianceOptions): ComplianceFilingItem[] {
  const items: ComplianceFilingItem[] = [
    {
      code: 'BOOKS',
      name: 'Accounting & Bank Reconciliation',
      frequency: 'Monthly',
      category: 'Accounting',
      note: 'Transaction categorization, ledger cleanup, and P&L tracking.',
    },
  ];

  if (options.gstRegistered) {
    items.push(
      {
        code: 'GSTR-1',
        name: 'Outward Supply Return',
        frequency: 'Monthly / Quarterly',
        category: 'Tax',
        note: 'Invoice-level sales filing due by the 11th (monthly) or QRMP cycle.',
      },
      {
        code: 'GSTR-3B',
        name: 'Summary GST Return & ITC Claim',
        frequency: 'Monthly / Quarterly',
        category: 'Tax',
        note: 'Tax payment, GSTR-2B reconciliation, and net liability settlement.',
      },
      {
        code: 'GSTR-9',
        name: 'Annual GST Return',
        frequency: 'Annual',
        category: 'Tax',
        note: 'Consolidated annual reconciliation when applicable by turnover.',
      }
    );
  }

  switch (options.entityType) {
    case 'proprietorship':
      items.push({
        code: 'ITR-3 / 4',
        name: 'Individual Business Income Tax Return',
        frequency: 'Annual',
        category: 'Tax',
        note: 'Filing under regular or presumptive taxation scheme.',
      });
      break;
    case 'llp':
      items.push(
        {
          code: 'ITR-5',
          name: 'LLP Income Tax Return',
          frequency: 'Annual',
          category: 'Tax',
          note: 'Annual tax filing for Limited Liability Partnerships.',
        },
        {
          code: 'Form 11',
          name: 'LLP Annual Return',
          frequency: 'Annual (May 30)',
          category: 'Corporate',
          note: 'Partner details and contribution statement filed with MCA.',
        },
        {
          code: 'Form 8',
          name: 'Statement of Account & Solvency',
          frequency: 'Annual (Oct 30)',
          category: 'Corporate',
          note: 'Mandatory financial statement and solvency declaration.',
        },
        {
          code: 'DIR-3 KYC',
          name: 'Designated Partner KYC',
          frequency: 'Annual (Sep 30)',
          category: 'Corporate',
          note: 'Yearly DIN verification for every designated partner.',
        }
      );
      break;
    case 'opc':
      items.push(
        {
          code: 'ITR-6',
          name: 'Company Income Tax Return',
          frequency: 'Annual',
          category: 'Tax',
          note: 'Corporate return filing for One Person Companies.',
        },
        {
          code: 'AOC-4',
          name: 'Financial Statement Filing',
          frequency: 'Annual',
          category: 'Corporate',
          note: 'Balance sheet, P&L, and audit report submitted to ROC.',
        },
        {
          code: 'MGT-7A',
          name: 'Abridged Annual Return',
          frequency: 'Annual',
          category: 'Corporate',
          note: 'Annual company details filed with Registrar of Companies.',
        },
        {
          code: 'DIR-3 KYC',
          name: 'Director KYC',
          frequency: 'Annual (Sep 30)',
          category: 'Corporate',
          note: 'Annual identity verification for director DIN status.',
        }
      );
      break;
    case 'pvt-ltd':
      items.push(
        {
          code: 'ITR-6',
          name: 'Corporate Income Tax Return',
          frequency: 'Annual',
          category: 'Tax',
          note: 'Annual corporate income tax filing with statutory audit alignment.',
        },
        {
          code: 'AOC-4',
          name: 'Audited Financial Statements',
          frequency: 'Annual',
          category: 'Corporate',
          note: 'Board-approved financial statements filed within 30 days of AGM.',
        },
        {
          code: 'MGT-7',
          name: 'MCA Annual Return',
          frequency: 'Annual',
          category: 'Corporate',
          note: 'Shareholding, directors, and compliance summary filed post-AGM.',
        },
        {
          code: 'ADT-1 & KYC',
          name: 'Statutory Auditor & Director KYC',
          frequency: 'Annual / Event-Based',
          category: 'Corporate',
          note: 'Auditor appointment records and DIR-3 KYC for all directors.',
        }
      );
      break;
  }

  items.push({
    code: 'UDYAM',
    name: 'MSME (Udyam) Registration',
    frequency: 'One-Time / Update',
    category: 'License',
    note: 'Unlocks priority lending, subsidies, and delayed-payment protection.',
  });

  if (options.handlesFood) {
    items.push({
      code: 'FSSAI',
      name: 'FSSAI Food Business License',
      frequency: 'Renewal-Tracked',
      category: 'License',
      note: 'Mandatory Basic, State, or Central license for food operations.',
    });
  }

  if (options.importsOrExports) {
    items.push({
      code: 'IEC',
      name: 'Import Export Code',
      frequency: 'Annual Update',
      category: 'License',
      note: 'DGFT registration required for cross-border trade and billing.',
    });
  }

  return items;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateConsultationForm(input: ConsultationFormInput): ConsultationFormErrors {
  const errors: ConsultationFormErrors = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (input.email.trim() && !EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitsOnly = input.phone.replace(/\D/g, '');
  if (!input.phone.trim()) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (digitsOnly.length < 10 || digitsOnly.length > 13) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }

  if (!input.service.trim()) {
    errors.service = 'Please select a service area.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please share a brief summary of your requirement (at least 10 characters).';
  }

  return errors;
}

export function buildWhatsAppUrl(phoneIntl: string, message: string): string {
  const digits = phoneIntl.replace(/\D/g, '');
  const trimmed = message.trim();
  if (!trimmed) return `https://wa.me/${digits}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(trimmed)}`;
}

export function createInquiryReference(seed: number): string {
  const suffix = String(Math.abs(Math.floor(seed)) % 1000000).padStart(6, '0');
  return `LL-${suffix}`;
}
