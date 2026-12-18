import { Landmark, LifeBuoy, Lock, Percent, ScrollText, ShieldCheck } from 'lucide-react';
import { company } from '@/config/company';
import type { PolicyMetadata } from '@/types';

export const policies: PolicyMetadata[] = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    description: 'How personal information is collected, used, stored and protected.',
    icon: Lock,
    effectiveDate: null,
    version: null,
  },
  {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    description: 'The terms that govern the use of this website and its content.',
    icon: ScrollText,
    effectiveDate: null,
    version: null,
  },
  {
    slug: 'fair-practices-code',
    title: 'Fair Practices Code',
    description: 'Your rights when you apply for finance, repay a loan or collect your documents.',
    introduction: `${company.name} (“Sukhchain”, “we”) applies this Code to customers and applicants, including those who deal with our branches, representatives, digital lending apps and service providers. It covers vehicle and equipment finance, hire purchase, leases where applicable, and other loans including short-term personal loans through My EMI.`,
    icon: ShieldCheck,
    effectiveDate: null,
    version: '1.0',
  },
  {
    slug: 'grievance-redressal',
    title: 'Grievance Redressal Policy',
    description:
      'How to make a complaint, when to expect a reply and how to contact the RBI Ombudsman.',
    introduction: `You can complain directly to ${company.name}, free of charge. We handle concerns about applications, charges, payments, recovery, privacy, credit reports, vehicle repossession and document release. We remain responsible for complaints about our lending service providers and agents.`,
    icon: LifeBuoy,
    shortcuts: [
      { label: 'Grievance officers', to: '#grievance-officers' },
      { label: 'RBI Ombudsman', to: '#rbi-ombudsman' },
      { label: 'Bhopal office', to: '#bhopal-office' },
    ],
    effectiveDate: null,
    version: '1.0',
  },
  {
    slug: 'interest-rate-policy',
    title: 'Interest Rate Policy',
    description:
      'Annual interest rates, loan charges, prepayment terms and digital loan cancellation.',
    introduction: `${company.name} sets prices under a Board-approved model. This policy covers our vehicle and equipment finance, hire purchase, applicable lease finance and personal loans, including loans offered through My EMI.`,
    icon: Percent,
    shortcuts: [
      { label: 'Interest rates', to: '#interest-rates' },
      { label: 'Loan charges', to: '#loan-charges' },
    ],
    effectiveDate: null,
    version: '1.0',
  },
  {
    slug: 'regulatory-disclosures',
    title: 'Regulatory Disclosures',
    description:
      'Our registration, governance, digital lending partners and support for legal heirs.',
    icon: Landmark,
    shortcuts: [
      { label: 'Digital lending', to: '#digital-lending' },
      { label: 'Support and complaints', to: '#support' },
      { label: 'Legal heirs', to: '#legal-heirs' },
    ],
    effectiveDate: null,
    version: '1.0',
  },
];
