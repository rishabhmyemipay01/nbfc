import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export interface NavigationItem {
  label: string;
  to: string;
  children?: NavigationItem[];
}

export interface FooterLink {
  label: string;
  to: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface Service {
  id: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  /** False until the company has confirmed this product for public display. */
  confirmed: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactInfo {
  email: string | null;
  /** Phone numbers as displayed, e.g. "0755 - 4202308, 4276976". */
  phone: string | null;
  /** Dialable numbers (with STD code) used for tel: links. */
  phoneNumbers: string[];
  address: string | null;
  officeHours: string | null;
}

export interface CompanyInfo {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  /** Year of incorporation, as supplied by the company. */
  foundedYear: number;
  incorporationDate: string;
  incorporationRoc: string;
  currentRoc: string;
  /** Previous legal name, shown on regulatory disclosures. */
  formerName: string | null;
  rbiOffice: string;
  operatingLocations: string[];
  /** Official identifiers: null means "not yet supplied" and renders as a placeholder. */
  cin: string | null;
  rbiRegistrationNumber: string | null;
  registeredOffice: string | null;
  contact: ContactInfo;
}

export interface SectionProps {
  id?: string;
  className?: string;
  children?: ReactNode;
}

export interface PolicyMetadata {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  effectiveDate: string | null;
  version: string | null;
}

export interface ValuePoint {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ApproachStep {
  title: string;
  description: string;
}

export interface Professional {
  name: string;
  role: string;
  summary: string;
  highlights?: string[];
}
