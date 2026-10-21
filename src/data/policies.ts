import { Landmark, LifeBuoy, Lock, Percent, ScrollText, ShieldCheck } from 'lucide-react';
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
    description: 'Our commitment to fair, transparent and respectful customer dealings.',
    icon: ShieldCheck,
    effectiveDate: null,
    version: null,
  },
  {
    slug: 'grievance-redressal',
    title: 'Grievance Redressal',
    description: 'How to raise a concern and how we respond and escalate.',
    icon: LifeBuoy,
    effectiveDate: null,
    version: null,
  },
  {
    slug: 'interest-rate-policy',
    title: 'Interest Rate Policy',
    description: 'The principles used to determine interest rates and charges.',
    icon: Percent,
    effectiveDate: null,
    version: null,
  },
  {
    slug: 'regulatory-disclosures',
    title: 'Regulatory Disclosures',
    description: 'Statutory and regulatory information about the company.',
    icon: Landmark,
    effectiveDate: null,
    version: null,
  },
];
